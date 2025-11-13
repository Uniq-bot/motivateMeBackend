import { User } from "../models/user.model.js";
import { generateJwt } from "../utils/generateToken.js";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user exists
    const existed = await User.findOne({ email });
    if (existed)
      return res.status(400).json({ message: "User already exists" });

    // Create new user
    const newUser = await User.create({
      username: {
        firstName: username.firstName,
        lastName: username.lastName,
      },
      email,
      password,
    });

    // Generate JWT after user is created
    const token = generateJwt(newUser);

    // Remove password before sending response
    const { password: pwd, ...userWithoutPassword } = newUser.toObject();

    res.status(201).json({
      success: true,
      message: "Registered",
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    console.error("Cannot register User because:", error);
    res.status(500).json({
      success: false,
      message: "Cannot register user",
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await user.isPasswordMatch(password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    const token = generateJwt(user);

    const { password: pwd, ...userWithoutPassword } = user.toObject();

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    console.error("Cannot Login User because:", error);
    res.status(500).json({
      success: false,
      message: "Cannot Login user",
    });
  }
};


export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password"); // exclude password
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ message: "Server error" });
  }
};
