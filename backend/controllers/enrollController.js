const Enrollment = require('../models/Enrollment');

exports.enroll = async (req, res) => {
    try {
        const exists = await Enrollment.findOne({ student: req.user.id, course: req.body.courseId });
        if (exists) return res.status(400).json({ message: 'Already enrolled' });
        const enrollment = await Enrollment.create({ student: req.user.id, course: req.body.courseId });
        res.status(201).json(enrollment);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getMyCourses = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.user.id }).populate('course');
        res.json(enrollments);
    } catch (err) { res.status(500).json({ message: err.message }); }
};