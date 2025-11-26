import { Router } from 'express';
import { body } from 'express-validator';
import AuthController from '../controllers/auth.controller';

const router = Router();

router.post('/register', [body('email').isEmail(), body('password').isLength({ min: 8 })], AuthController.register);
router.post('/login', [body('email').isEmail(), body('password').exists()], AuthController.login);
router.post('/refresh', AuthController.refresh);
router.post('/logout', AuthController.logout);

export default router;
