const mongoose = require('mongoose')
       const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
        isActive: { type: Boolean, default: true }
})
      const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  isActive: { type: Boolean, default: true }
})
        const enrollmentSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
        courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  enrolledAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
})

      const Student = mongoose.model('Student', studentSchema);
const Course = mongoose.model('Course', courseSchema)
     const Enrollment = mongoose.model('Enrollment', enrollmentSchema)
module.exports = { Student, Course, Enrollment }