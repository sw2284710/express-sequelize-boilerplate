import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../models';
import logger from '../utils/logger';

const JWT_SECRET = process.env.JWT_SECRET || 'change_me_supersecret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '15m';
const REFRESH_EXPIRES_IN = process.env.REFRESH_TOKEN_EXPIRES_IN || '7d';

class AuthService {
  static async register({ email, password }: { email: string; password: string }) {
    //check if User exists
    const existing = await db.User.findOne({ where: { email } });
    if (existing) throw Object.assign(new Error('Email already in use'), { status: 409 });

    const hashed = await bcrypt.hash(password, 10);
    const user = await db.User.create({ email, password: hashed }); // ✅ no "any"

    return user;
  }


  static async login({ email, password }: { email: string; password: string }) {
    const user = await (db.User as any).findOne({ where: { email } });
    if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });
    const match = await bcrypt.compare(password, user.password);
    if (!match) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

    const payload = { sub: user.id, role: user.role };
    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    const refreshToken = jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: REFRESH_EXPIRES_IN });

    const expiresAt = new Date(Date.now() + AuthService.parseDuration(REFRESH_EXPIRES_IN));
    await (db.RefreshToken as any).create({ token: refreshToken, userId: user.id, expiresAt });

    return { accessToken, refreshToken, expiresIn: JWT_EXPIRES_IN };
  }

  static async refresh({ refreshToken }: { refreshToken: string }) {
    if (!refreshToken) throw Object.assign(new Error('No refresh token'), { status: 400 });

    const rt = await (db.RefreshToken as any).findOne({ where: { token: refreshToken, revoked: false } });
    if (!rt) throw Object.assign(new Error('Invalid refresh token'), { status: 401 });

    if (new Date(rt.expiresAt) < new Date()) throw Object.assign(new Error('Refresh token expired'), { status: 401 });

    const payload: any = jwt.verify(refreshToken, JWT_SECRET);

    const accessToken = jwt.sign({ sub: payload.sub, role: (await (db.User as any).findByPk(payload.sub)).role }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN
    });

    return { accessToken, refreshToken, expiresIn: JWT_EXPIRES_IN };
  }

  static async logout({ refreshToken }: { refreshToken: string }) {
    if (!refreshToken) return;
    await (db.RefreshToken as any).update({ revoked: true }, { where: { token: refreshToken } });
  }

  static parseDuration(str: string) {
    const num = Number(str.replace(/[^0-9]/g, ''));
    if (str.endsWith('d')) return num * 24 * 60 * 60 * 1000;
    if (str.endsWith('h')) return num * 60 * 60 * 1000;
    if (str.endsWith('m')) return num * 60 * 1000;
    return num * 1000;
  }
}

export default AuthService;
