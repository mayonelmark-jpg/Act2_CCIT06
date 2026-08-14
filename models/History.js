import mongoose from 'mongoose';

const historySchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
    trim: true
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
  temp: {
    type: Number
  },
  condition: {
    type: String
  },
  icon: {
    type: String
  },
  searchedAt: {
    type: Date,
    default: Date.now
  }
});

export const History = mongoose.models.History || mongoose.model('History', historySchema);
