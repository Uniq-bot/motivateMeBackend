import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./DB/connect.db.js";
import authRoutes from "./routes/auth.routes.js";
import postroutes from "./routes/post.routes.js";
import nodemailer from "nodemailer";
dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// connect to database
connectDB();
// nodemailer
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "uniqueprajapati45@gmail.com", // your Gmail
    pass: "rasd fnsa nkve lyda", // 16-digit App Password
  },
});
app.post("/send-mail", async (req, res) => {
  const { email, subject, message } = req.body;
  try {
    await transporter.sendMail({
      from: email,
      to: "uniqueprajapati45@gmail.com",
      subject: subject,
      text:message
    });
    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.log("cant mail them: ", error);
  }
});
// route for regi
app.use("/api/auth", authRoutes);
app.use("/api/post", postroutes);
app.listen(process.env.PORT, () => {
  // Server is listening
});
