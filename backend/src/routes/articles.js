import express from 'express';
import { Article } from '../models/Article.js';
import { User } from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/articles?section=Crypto&region=Pakistan
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.section && req.query.section !== 'All') {
      filter.section = String(req.query.section);
    }
    if (req.query.region && req.query.region !== 'Worldwide') {
      filter.region = String(req.query.region);
    }
    const articles = await Article.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json({ articles });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to load articles' });
  }
});

// GET /api/articles/:id
router.get('/:id', async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json({ article });
  } catch {
    res.status(400).json({ error: 'Invalid article ID' });
  }
});

// POST /api/articles (Protected)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, deck, body, section, region, location, image } = req.body;
    if (!title || !deck || !section) {
      return res.status(400).json({ error: 'Title, deck, and section are required' });
    }
    const author = await User.findById(req.user.sub);
    if (!author) return res.status(401).json({ error: 'User not found' });

    const paragraphs = Array.isArray(body)
      ? body.map(String).filter(Boolean)
      : String(body || '')
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean);

    const created = await Article.create({
      title: String(title).trim(),
      deck: String(deck).trim(),
      body: paragraphs.length > 0 ? paragraphs : [String(deck).trim()],
      section,
      region: region || 'Worldwide',
      location: location || '',
      image: image || '',
      author: author._id,
      authorName: author.name,
      authorHandle: author.handle
    });
    res.status(201).json({ article: created });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to create article' });
  }
});

// DELETE /api/articles/:id (Protected: author or editor/admin)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    const isOwner = article.author.toString() === req.user.sub;
    const isModerator = ['editor', 'admin'].includes(req.user.role);
    if (!isOwner && !isModerator) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    await article.deleteOne();
    res.status(204).send();
  } catch {
    res.status(400).json({ error: 'Invalid article ID' });
  }
});

export default router;
