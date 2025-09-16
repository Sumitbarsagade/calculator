// models/Fitness.js
import mongoose from 'mongoose';

const fitnessSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  weightLogs: [
    {
      weight: Number,
      date: { type: Date, default: Date.now }
    }
  ],
  foodIntake: [
    {
      foodItem: String,
      calories: Number,
      date: { type: Date, default: Date.now }
    }
  ],
  exerciseChart: [
    {
      exerciseName: String,
      reps: String,
      date: { type: Date, default: Date.now }
    }
  ],
  avgCaloriesBurnedPerDay: Number,
  desiredWeight: Number
});


export const User = mongoose.models.Fitness || mongoose.model('Fitness', fitnessSchema);
