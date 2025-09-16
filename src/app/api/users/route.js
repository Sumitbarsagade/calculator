const User = require('../models/User');
const bcrypt = require('bcryptjs');


// Register a new user
exports.registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  const lowercaseUsername = username.toLowerCase();

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({ username:lowercaseUsername, email, password: hashedPassword });
    await user.save();
    console.log("successful")

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all users (for testing)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Server error' });
    
  }
};



