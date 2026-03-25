// authMiddleware.js
import jwt from "jsonwebtoken";

export default function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader)
      return res.status(401).json({ message: "No token provided!" });
    if (!authHeader.startsWith("Bearer "))
      return res.status(401).json({ message: "Invalid token format!" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    req.user = { id: decoded.id, role: decoded.role, name: decoded.name };

    next(); // ✅ must call next
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token!" });
  }
}
