import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

// Verifies the Bearer token on the Authorization header and attaches the
// authenticated admin (minus password) to req.admin. Blocks the request
// with 401 if the token is missing, malformed, expired, or the admin no
// longer exists.
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized, no token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const admin = await Admin.findById(decoded.id);
    if (!admin) {
      return res.status(401).json({ message: "Not authorized, admin no longer exists" });
    }

    req.admin = admin;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, invalid or expired token" });
  }
};

// Restricts a route to superadmins only (e.g. managing other admin accounts).
export const requireSuperAdmin = (req, res, next) => {
  if (req.admin?.role !== "superadmin") {
    return res.status(403).json({ message: "Forbidden: superadmin access required" });
  }
  next();
};
