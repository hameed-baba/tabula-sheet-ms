import jwt from "jsonwebtoken";

export const generateToken = (userId) => {
  const payload = { id: userId };
  const token = jwt.sign(payload, process.env.JWT_SECRECT, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  return token
};