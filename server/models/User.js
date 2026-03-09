const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    // ✅ ADDED: Username field to match your 'Join Community' form
    username: { 
      type: String, 
      required: true, 
      unique: true,
      trim: true 
    },
    // ✅ IMPROVED: Added lowercase to prevent email casing bugs
    email: { 
      type: String, 
      required: true, 
      unique: true,
      trim: true,
      lowercase: true 
    },
    password: { 
      type: String, 
      required: true 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);