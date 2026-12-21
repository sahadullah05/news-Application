import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    deck: { type: String, required: true, trim: true, maxlength: 320 },
    body: { type: [String], required: true },
    section: {
      type: String,
      enum: ['World', 'Business', 'Crypto', 'Culture', 'Science'],
      required: true
    },
    region: { type: String, default: 'Worldwide' },
    location: { type: String, default: '' },
    image: { type: String, default: '' },
    readTime: { type: String, default: '4 min read' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    authorHandle: { type: String, required: true }
  },
  { timestamps: true }
);

export const Article = mongoose.model('Article', articleSchema);
