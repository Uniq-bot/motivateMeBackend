import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const generateJwt = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
    name: user.username.firstName + " " + user.username.lastName
  };

  const options = {
    expiresIn: '7d'
  };

  return jwt.sign(payload, process.env.JWT_SECRET, options);
};
