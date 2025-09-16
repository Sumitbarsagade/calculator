// models/PersonalDetails.js
import mongoose from 'mongoose';

const personalDetailsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  salary: [
    {
      amount: Number,
      date: Date
    }
  ],
  weight: Number,
  gymTimings: String,
});

module.exports = mongoose.model('PersonalDetails', personalDetailsSchema);
export const User = mongoose.models.PersonalDetails || mongoose.model('PersonalDetails', personalDetailsSchema);