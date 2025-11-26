import { Sequelize } from 'sequelize';
import UserModel from './user';
import RefreshTokenModel from './refreshToken';
import config from '../config/sequelize-config';

const env = process.env.NODE_ENV || 'development';
const cfg: any = (config as any)[env];

export const sequelize = new Sequelize(cfg.database, cfg.username, cfg.password, cfg);

// Initialize models
export const User = UserModel(sequelize);
export const RefreshToken = RefreshTokenModel(sequelize);

// Define associations
RefreshToken.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(RefreshToken, { foreignKey: 'userId', as: 'refreshTokens' });

// Export DB object
const db = {
  sequelize,
  User,
  RefreshToken,
};

export default db;
