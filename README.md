# Node.js + Express + TypeScript + Sequelize Boilerplate

A clean and production-ready boilerplate featuring:

- TypeScript
- Express.js
- Sequelize ORM (MySQL)
- Role-based authentication (JWT + Refresh Tokens)
- Winston Logger + Morgan
- Centralized Error Handling
- Environment-based configuration

---

## 🚀 Features

- User Registration & Login (JWT Auth)
- Access + Refresh Token Flow
- Sequelize Models + Migrations
- Role Based Authorization
- Folder Structure for MNC-Level Projects
- Logger with Morgan + Winston
- Environment Config Support

---

## 📁 Project Structure

src/
config/
controllers/
models/
middlewares/
routes/
services/
utils/

## 🛠 Installation

Create a `.env` file:

PORT=3000
NODE_ENV=development
DATABASE_HOST=127.0.0.1
DATABASE_PORT=3306
DATABASE_NAME=db_name
DATABASE_USER=root
DATABASE_PASS=root
JWT_SECRET=supersecret
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d
LOG_LEVEL=info

## 🔧 Run migrations

npx sequelize-cli db:migrate

## ▶️ Start Project

npm run dev

Production:

npm run build
npm run start

## 🧪 API Endpoints

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/refresh-token`

---

## 📜 License

MIT