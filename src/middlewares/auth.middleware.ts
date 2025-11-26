import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Roles from '../utils/roles';
import db from '../models';

const JWT_SECRET = process.env.JWT_SECRET || 'change_me_supersecret';

// requiredRole can be string (single role) or array of roles
export default (requiredRole?: string | string[]) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token' });
    const token = authHeader.split(' ')[1];
    const payload: any = jwt.verify(token, JWT_SECRET);

    const user = await (db.User as any).findByPk(payload.sub);
    if (!user) return res.status(401).json({ error: 'Invalid token user' });

    req.user = { sub: payload.sub, role: user.role, iat: payload.iat, exp: payload.exp };

    if (requiredRole) {
      const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
      if (!roles.includes(user.role)) return res.status(403).json({ error: 'Forbidden' });
    }

    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};
