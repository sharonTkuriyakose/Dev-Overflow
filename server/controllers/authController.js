const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. REGISTER: Handles account creation
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please fill in username, email, and password." });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username: username.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword
    });

    await newUser.save();
    return res.status(201).json({ message: "Account created! Now please log in." });

  } catch (err) {
    console.error("Registration Error:", err);
    return res.status(500).json({ message: "Server error: " + err.message });
  }
};

// 2. LOGIN: Handles credential verification and Token issuance
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please provide email and password" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: "No user found with that email." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect password." });
    }

    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET || 'secret_key_123', 
      { expiresIn: '2h' }
    );

    return res.status(200).json({ 
      token, 
      user: { id: user._id, username: user.username, email: user.email } 
    });

  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({ message: "Login crash: " + err.message });
  }
};

// 3. GET ME: Fetches the current logged-in user's details for the Settings Page
exports.getMe = async (req, res) => {
  try {
    // req.user.id is provided by your Auth Middleware
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    
    // Returns the username and email to be displayed in Settings
    res.json(user); 
  } catch (err) {
    res.status(500).json({ message: "Server error fetching user details" });
  }
};

// 4. UPDATE PROFILE: Saves edited username/bio to the database
exports.updateProfile = async (req, res) => {
  const { username, bio } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Update only allowed fields
    if (username) user.username = username.trim();
    if (bio !== undefined) user.bio = bio.trim();

    await user.save();
    res.json({ message: "Profile updated successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Server error updating profile" });
  }
};