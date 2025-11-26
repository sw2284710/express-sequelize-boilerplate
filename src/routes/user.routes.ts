import { Router } from 'express';
import auth from '../middlewares/auth.middleware';
import Roles from '../utils/roles';

const router = Router();

// Accessible to any authenticated user
router.get('/me', auth(), async (req, res) => res.json({ data: { user: req.user } }));

// Admin-only route
router.get('/admin-only', auth(Roles.ADMIN), async (req, res) => res.json({ data: 'Top secret for admins' }));

export default router;
