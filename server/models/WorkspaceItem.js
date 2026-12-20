const mongoose = require('mongoose');
const workspaceItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  section: { type: String, required: true, enum: ['timeline', 'preparation', 'planner', 'interview', 'profile', 'settings'] },
  title: { type: String, required: true, trim: true }, data: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { timestamps: true });
workspaceItemSchema.index({ userId: 1, section: 1, updatedAt: -1 });
module.exports = mongoose.model('WorkspaceItem', workspaceItemSchema);
