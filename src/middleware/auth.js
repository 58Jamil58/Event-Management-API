const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {
  let token = req.cookies?.token;

  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }

  if (!token) {
    return res.status(401).json({
      message: "Access denied. No token provided. Please login or provide Bearer token."
    });
  }

  try {
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: "Authentication error" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();

  } catch (error) {
    res.status(400).json({ message: "Invalid token" });
  }
};

module.exports = { authenticate };