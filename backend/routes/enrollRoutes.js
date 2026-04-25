const router = require('express').Router();
const { enroll, getMyCourses } = require('../controllers/enrollController');
const { protect } = require('../middleware/authMiddleware');
router.post('/', protect, enroll);
router.get('/my-courses', protect, getMyCourses);
module.exports = router;