import jwt from "jsonwebtoken";
import config from "../config/config";
import { Types } from "mongoose";
export function generateToken(user: { _id: Types.ObjectId }):string {
  const token = jwt.sign(
    {
      id: user._id,
    },

    config.jwtSecret,

    {
      expiresIn: "7d",
    },
  );
  return token;
}
