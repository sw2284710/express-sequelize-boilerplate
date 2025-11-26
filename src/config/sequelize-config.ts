import dotenv from 'dotenv';
dotenv.config();

const common = {
  dialect: 'mysql' as const,
  logging: false
};

export default {
  development: {
    username: process.env.DATABASE_USER || 'root',
    password: process.env.DATABASE_PASS || null,
    database: process.env.DATABASE_NAME || 'app_db',
    host: process.env.DATABASE_HOST || '127.0.0.1',
    port: Number(process.env.DATABASE_PORT) || 3306,
    ...common
  },
  test: {
    username: process.env.DATABASE_USER || 'root',
    password: process.env.DATABASE_PASS || null,
    database: process.env.DATABASE_NAME || 'app_db_test',
    host: process.env.DATABASE_HOST || '127.0.0.1',
    port: Number(process.env.DATABASE_PORT) || 3306,
    ...common
  },
  production: {
    username: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASS,
    database: process.env.DATABASE_NAME,
    host: process.env.DATABASE_HOST,
    port: Number(process.env.DATABASE_PORT) || 3306,
    ...common
  }
};
