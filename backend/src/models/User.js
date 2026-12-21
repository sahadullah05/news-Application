import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    handle: { type: String, required: true, unique: true, lowercase: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    bio: { type: String, default: 'Reader on THE DAILY', maxlength: 220 },
    tags: { type: [String], default: [] },
    avatarColor: { type: String, default: '#111110' },
    avatarUrl: { type: String, default: '' },
    role: { type: String, enum: ['reader', 'editor', 'admin'], default: 'reader' },
    regionScope: { type: String, enum: ['worldwide', 'country', 'both'], default: 'both' },
    country: { type: String, default: 'Pakistan' },
    preferredCategories: {
      type: [String],
      default: ['World', 'Business', 'Crypto', 'Culture', 'Science']
    },
    following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    friends: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
