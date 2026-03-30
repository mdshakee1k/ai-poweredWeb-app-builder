import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { generateToken } from "../utils/jwt.utils.js";

export const register = async(name, email, password) => {
    try {
      const existing = await User.findOne({ email });
      if (existing) {
          const error = new Error('Email already Registered');
          error.statusCode = 409;
          throw error;
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, password: hashedPassword });
      const token = generateToken(user);

      return {
          token,
          user: {
              id: user._id, email: user.email, name: user.name
          },
      };
    } catch (error) {
      console.error('Register Service Error:', error);
      throw error;
    }
};

export const emailLogin = async (email, password) => {
    const user = await User.findOne({email});
    if(!user) {
        const error = new Error('Invalid Email or Password');
        error.statusCode = 401;
        throw error; 
    }

    const Ismatch = await bcrypt.compare(password, user.password);
    if(!Ismatch) {
        const error = new Error('Invalid email or Password');
        error.statusCode = 401;
        throw error;
    }

    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user);

    return {
        token, 
        user: {id: user._id, email: user.email, name: user.name},
    };
};

export const getUserProfile = async(userId) => {
    const user = await User.findById(userId);
    if(!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }

    return {
        id: user._id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin
    };
};