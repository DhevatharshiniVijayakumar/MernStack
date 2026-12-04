import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import authorizeRoles from '../middleware/roleMiddleware.js';

const router = express.Router();

// ADMIN ONLY
router.get(
    '/admin',
    authMiddleware,
    authorizeRoles('admin'),
    (req, res) => {
        res.status(200).json({
            message: 'Admin route accessed successfully',
            user: req.user
        });
    }
);

// MEMBER ONLY
router.get(
    '/member',
    authMiddleware,
    authorizeRoles('member'),
    (req, res) => {
        res.status(200).json({
            message: 'Member route accessed successfully',
            user: req.user
        });
    }
);

export default router;