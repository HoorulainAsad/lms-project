const router = require('express').Router();
const { getLessonsByCourse, createLesson, deleteLesson } = require('../controllers/lessonController');
const { protect, instructorOnly } = require('../middleware/authMiddleware');

router.get('/course/:courseId', protect, getLessonsByCourse);
router.post('/', protect, instructorOnly, createLesson);
router.delete('/:id', protect, instructorOnly, deleteLesson);

module.exports = router;
