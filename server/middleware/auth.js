const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // 1. Get token from the header (Bearer <token>)
  const token = req.header('Authorization')?.split(' ')[1];

  // 2. Check if no token
  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  // 3. Verify token
  try {
    // Uses the same secret key from your .env file
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key_123');
    
    // Add the user ID from the token to the request object
    req.user = decoded; 
    next();
  } catch (err) {
    res.status(401).json({ message: "Token is not valid" });
  }
};