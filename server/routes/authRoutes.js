const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const auth = require('../middleware/auth');
const router = express.Router();
const tokenFor = user => jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'change-this-secret-before-deployment', { expiresIn: '7d' });
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, profile: user.profile || {}, preferences: user.preferences || {} });
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, profile = {} } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
    if (password.length < 8) return res.status(400).json({ message: 'Use a password with at least 8 characters.' });
    if (await User.findOne({ email: email.toLowerCase().trim() })) return res.status(409).json({ message: 'An account with this email already exists.' });
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ name: name.trim(), email: email.toLowerCase().trim(), password: hash, profile: { ...profile, fullName: name.trim(), email: email.toLowerCase().trim() } });
    res.status(201).json({ token: tokenFor(user), user: publicUser(user) });
  } catch (e) { next(e); }
});
router.post('/login', async (req, res, next) => {
  try {
    const user = await User.findOne({ email: String(req.body.email || '').toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password))) return res.status(401).json({ message: 'Email or password is incorrect.' });
    res.json({ token: tokenFor(user), user: publicUser(user) });
  } catch (e) { next(e); }
});
router.get('/me', auth, (req, res) => res.json({ user: publicUser(req.user) }));
router.put('/profile', auth, async (req, res, next) => {
  try {
    const profile = { ...(req.user.profile || {}).toObject?.() || req.user.profile || {}, ...req.body };
    const name = String(profile.fullName || req.user.name).trim();
    const email = String(profile.email || req.user.email).toLowerCase().trim();
    const duplicate = await User.findOne({ email, _id: { $ne: req.user._id } });
    if (duplicate) return res.status(409).json({ message: 'That email is already used by another account.' });
    req.user.name = name; req.user.email = email; req.user.profile = profile;
    await req.user.save(); res.json({ user: publicUser(req.user) });
  } catch (e) { next(e); }
});
router.put('/password', auth, async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);
    if (!(await bcrypt.compare(String(currentPassword || ''), user.password))) return res.status(400).json({ message: 'Current password is incorrect.' });
    if (!newPassword || newPassword.length < 8) return res.status(400).json({ message: 'New password must contain at least 8 characters.' });
    user.password = await bcrypt.hash(newPassword, 12); await user.save(); res.json({ message: 'Password updated successfully.' });
  } catch (e) { next(e); }
});
router.put('/preferences', auth, async (req, res, next) => { try { req.user.preferences = { ...(req.user.preferences || {}).toObject?.() || req.user.preferences || {}, ...req.body }; await req.user.save(); res.json({ preferences: req.user.preferences }); } catch (e) { next(e); } });
module.exports = router;
