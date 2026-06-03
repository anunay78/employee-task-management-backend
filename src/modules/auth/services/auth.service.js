import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from '../../user/model/user.model.js'
import { errorResponse } from "../../../utils/apiResponse.js";

export const signupService = async (body) => {
    const existingUser = await User.findOne({ email: body.email });
    if (existingUser) {
        return errorResponse(res, 409, "User with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);
    body.password = hashedPassword;
    const user = await User.create(body);

    return user;
};

export const loginService = async (email, password,res) => {
    const user = await User.findOne({ email });

    if (!user) {

        return errorResponse(res, 401, "Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return errorResponse(res, 401, "Invalid email or password");
    }

    return user
};


export const generateToken = (user) => {
  return jwt.sign(
    {
      userId: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );
};