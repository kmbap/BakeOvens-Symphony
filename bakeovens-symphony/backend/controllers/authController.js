import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists!" }); // 400 error client side

    const user = await User.create({ username, email, password });
    res.status(201).json({ message: "User successfully registered!", user }); // call success response; 200 generic "success"
  } catch (error) {
    res.status(500).json({ message: error.message }); // 500 internal server error
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    const isMatched = await bcrypt.compare(password, user.password);
    if (user && isMatched) {
      const token = jwt.sign(
        {
          id: user._id,
          role: user.role,
          name: user.username,
        },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1d" },
      );

      res.status(200).json({
        message: "User successfully logged in!",
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        token,
      });
    } else
      return res.status(401).json({ message: "Invalid email or password!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const logout = async (req, res) => {
  res.status(200).json({ message: "User logged out successfully!" });
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("_id username email role");
    res.status(200).json({ data: users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
