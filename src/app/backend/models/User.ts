import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
  },
  
 email: {
  type: String,
  required: [true, 'Email is required'],
  unique: true,
  lowercase: true,
  trim: true,
  match: [
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    'Please enter a valid email address',
  ],
},

 password: {
  type: String,
  required: [true, 'Password is required'],
  minlength: [8, 'Password must be at least 8 characters'],
  validate: {
    validator: function (value:string) {
      return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value);
    },
    message:
      'Password must include at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character',
  },
}
,
});

export const User = mongoose.models.User || mongoose.model('User', userSchema);
