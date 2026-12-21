import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { upload, uploadBufferToCloudinary } from '../middleware/upload.js';

const router = express.Router();

router.post('/', requireAuth, upload.single('media'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No media file provided (field name: media)' });
    }
    const result = await uploadBufferToCloudinary(req.file);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Upload failed' });
  }
});

export default router;
