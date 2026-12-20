const mongoose = require('mongoose');
const applicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  studentName: { type: String, default: 'Student' }, company: { type: String, required: true }, role: { type: String, required: true },
  location: String, package: String, skills: String,
  status: { type: String, enum: ['Not Applied', 'Applied'], default: 'Not Applied' },
  saved: { type: Boolean, default: true }, applicationDeadline: String, assessmentDate: String, interviewDate: String, notes: String
}, { timestamps: true });
module.exports = mongoose.model('Application', applicationSchema);
