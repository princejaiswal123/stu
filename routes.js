const express = require('express')
     const router = express.Router()
          const { Student, Course, Enrollment } = require('./models');

        router.post('/students', async (req, res) => {
  const s = await Student.create(req.body);
         res.json(s);
});

router.post('/courses', async (req, res) => {
          const c = await Course.create(req.body);
  res.json(c);
});

     router.post('/enroll', async (req, res) => {
  const { studentId, courseId } = req.body;
         const student = await Student.findOne({ _id: studentId, isActive: true })
  const course = await Course.findOne({ _id: courseId, isActive: true })
  if (!student || !course) return res.status(400).json({ msg: 'Invalid or inactive' });
         const e = await Enrollment.create({ studentId, courseId });
  res.json(e);
});

router.delete('/students/:id', async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, { isActive: false });
  await Enrollment.updateMany({ studentId: req.params.id }, { isActive: false });
  res.json({ msg: 'Student deleted' });
})
         router.delete('/courses/:id', async (req, res) => {
       await Course.findByIdAndUpdate(req.params.id, { isActive: false });
  await Enrollment.updateMany({ courseId: req.params.id }, { isActive: false });
  res.json({ msg: 'Course deleted' });
})
       router.get('/students/:id/courses', async (req, res) => {
  const data = await Enrollment.find({ studentId: req.params.id, isActive: true })
    .populate({ path: 'courseId', match: { isActive: true } });
  res.json(data.map(e => e.courseId).filter(Boolean));
})

    router.get('/courses/:id/students', async (req, res) => {
  const data = await Enrollment.find({ courseId: req.params.id, isActive: true })
    .populate({ path: 'studentId', match: { isActive: true } });
  res.json(data.map(e => e.studentId).filter(Boolean));
})
module.exports = router