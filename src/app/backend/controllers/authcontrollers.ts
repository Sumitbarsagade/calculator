import { User } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import validator from 'validator';
import { connectDB } from '../config/db';

export const register = async (req: any) => {
  await connectDB();

  const { username, email, password } = await req.json();
  
  // ✅ Basic Validation
  if (!username || username.trim().length < 3) {
    return { status: 400, message: 'Username must be at least 3 characters' };
  }

  if (!email || !validator.isEmail(email)) {
    return { status: 400, message: 'Invalid email address' };
  }

  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!password || !strongPasswordRegex.test(password)) {
    return {
      status: 400,
      message:
        'Password must be at least 8 characters and include uppercase, lowercase, number, and special character',
    };
  }

  // ✅ Check for existing user
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return { status: 400, message: 'Email already exists in database' };
  }

  const existingUsername = await User.findOne({ username });
  if (existingUsername) {
    return { status: 400, message: 'this username already exists' };
  }

  // ✅ Hash password and create user
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    username: username.trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
  });

  // ✅ Generate JWT
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, {
    expiresIn: '1d',
  });

  return { status: 201, message: 'Signup successful', token };
};

export const login = async (req: any) => {
    await connectDB();
  const { email, password } = await req.json();
   console.log("email"+ email + "password"+ password)
  const user = await User.findOne({ email });
  if (!user) return { status: 401, message: 'Invalid credentials' };

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return { status: 401, message: 'Invalid credentials' };

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, {
    expiresIn: '1d',
  });

  return { status: 200, message:"login successfully", token };
};
