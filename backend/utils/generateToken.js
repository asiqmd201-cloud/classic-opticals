import jwt from "jsonwebtoken";

// Signs a short-lived JWT containing the admin's id and role.
const generateToken = (adminId, role) => {
  return jwt.sign({ id: adminId, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

export default generateToken;
