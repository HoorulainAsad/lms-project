const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

exports.getLessonsByCourse = async (req, res) => {
    try {
        const lessons = await Lesson.find({ course: req.params.courseId });
        res.json(lessons);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.createLesson = async (req, res) => {
    console.log("Create lesson request received. Payload:", req.body, "User:", req.user);
    try {
        const course = await Course.findById(req.body.courseId);
        if (!course) {
            console.log("Course not found for ID:", req.body.courseId);
            return res.status(404).json({ message: 'Course not found' });
        }
        
        // ensure only the instructor of the course can add lessons (or admin)
        if (req.user.role !== 'admin' && (!course.instructor || course.instructor.toString() !== req.user.id)) {
            console.log("Auth failed. Course instructor:", course.instructor, "User:", req.user.id);
            return res.status(403).json({ message: 'Not authorized to add lessons to this course' });
        }

        const lesson = await Lesson.create({ ...req.body, course: req.body.courseId });
        console.log("Lesson created successfully:", lesson._id);
        res.status(201).json(lesson);
    } catch (err) { 
        console.error("Create Lesson Error:", err);
        res.status(500).json({ message: err.message }); 
    }
};

exports.deleteLesson = async (req, res) => {
    try {
        const lesson = await Lesson.findById(req.params.id).populate('course');
        if (!lesson) return res.status(404).json({ message: 'Lesson not found' });

        if (req.user.role !== 'admin' && (!lesson.course || !lesson.course.instructor || lesson.course.instructor.toString() !== req.user.id)) {
             return res.status(403).json({ message: 'Not authorized to delete this lesson' });
        }

        await Lesson.findByIdAndDelete(req.params.id);
        res.json({ message: 'Lesson deleted' });
    } catch (err) { 
        console.error("Delete Lesson Error:", err);
        res.status(500).json({ message: err.message }); 
    }
};
