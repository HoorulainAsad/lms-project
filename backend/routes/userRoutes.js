const router = require('express').Router();
const { getUsers, deleteUser, getUserProfile, updateUserProfile } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
router.get('/', protect, adminOnly, getUsers);
router.delete('/:id', protect, adminOnly, deleteUser);
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);
module.exports = router;