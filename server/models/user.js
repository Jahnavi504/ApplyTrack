const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 8 },
  profile: { type: mongoose.Schema.Types.Mixed, default: {} },
  preferences: { type: mongoose.Schema.Types.Mixed, default: { theme: 'Light', eventReminders: true, emailUpdates: false, visibility: 'Private' } }
}, { timestamps: true });
module.exports = mongoose.model('User', userSchema);
