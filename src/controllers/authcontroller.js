import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendEmail } from "../middlewares/email.js";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    console.log(req.body);
    console.log("BODY:", req.body);

    if (!username || !email || !password) {
      return res.status(400).json({ message: "fill in your information" });
    }

    // check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }
    console.log("Checking existing user");
    // create user;

    const user = await User.create({
      username,
      email,
      password,
    });
    console.log("Creating user");
    console.log("User created");

    console.log("Sending email");
    await sendEmail({
      to: user.email,
      subject: "Welcome to our new application",
      html: `
        <h2>Hello ${user.username}</h2>
        <p>Welcome to our new application!</p>
        <p>you are welcome to ur application onboarding you soon.</p>
      `,
    });
    console.log("Email sent");

    return res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

// LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

      // generate token
     const token = jwt.sign({user:user.username}, process.env.SECRETPIN, {expiresIn:"1d"} )

    //  sending of token to user
  
    res.cookie("token", token, {
     httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,  
    })

    // save token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "Login successful",

      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      token
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const logoutUser = (req, res) => {
  res.clearCookie("token");
  res.status(200).json({
    message: "Logout successful",
  });
}

  export const allusers = async(req,res)=>{

  try {
     const getalluser = await User.find();// populate all users;
     res.status(200).json({message:"all users fetched", getalluser})

    
  } catch (error) {
    console.log(error.message)
    res.status(500).json({message:"internal server error"})
  }
  

 }