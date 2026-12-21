import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';
import { sendWelcomeEmail } from '../utils/mailer.js';

const router = express.Router();

function issueSessionCookie(res, user) {
  const token = jwt.sign(
    { sub: user._id.toString(), role: user.role, handle: user.handle },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  res.cookie('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
  return token;
}

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    handle: user.handle,
    bio: user.bio,
    tags: user.tags,
    avatarColor: user.avatarColor,
    avatarUrl: user.avatarUrl,
    role: user.role,
    regionScope: user.regionScope,
    country: user.country,
    preferredCategories: user.preferredCategories
  };
}

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, bio } = req.body;
    if (!name || !email || !password || String(password).length < 6) {
      return res.status(400).json({ error: 'Name, email, and 6+ char password are required' });
    }
    const normalizedEmail = String(email).toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }
    const slug = String(name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/^\.|\.$/g, '');
    const handle = `@${slug || 'reader'}.${Math.floor(100 + Math.random() * 900)}`;
    const passwordHash = await bcrypt.hash(String(password), 12);

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      handle,
      bio: bio ? String(bio).trim() : 'Reader on THE DAILY',
      passwordHash
    });

    const token = issueSessionCookie(res, user);
    sendWelcomeEmail({ to: user.email, name: user.name }).catch(() => {
      // Do not fail signup if SMTP is unavailable
    });
    res.status(201).json({ ok: true, token, user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email || '').toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash');
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const valid = await bcrypt.compare(String(password || ''), user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const token = issueSessionCookie(res, user);
    res.json({ ok: true, token, user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Login failed' });
  }
});

router.post('/logout', (_req, res) => {
  res.clearCookie('session');
  res.json({ ok: true });
});

router.get('/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.user.sub);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user: sanitizeUser(user) });
});

export default router;
