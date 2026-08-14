import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  country: {
    type: String,
    default: ''
  },
  lat: {
    type: Number
  },
  lon: {
    type: Number
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

export const Favorite = mongoose.models.Favorite || mongoose.model('Favorite', favoriteSchema);
