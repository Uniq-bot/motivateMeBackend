import mongoose from "mongoose";
import bcrypt from 'bcrypt'
const userSchema = new mongoose.Schema(
  {
    username: {
      firstName: {
        type: String,
        required: true,
        trim: true
      },
      lastName: {
        type: String,
        required: true,
        trim: true
      }
    },
    email: {
      type: String,
      required: true,
      unique: true,      // important for login
      lowercase: true,   // normalize emails
      trim: true
    },
    password: {
      type: String,
      required: true
    }
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);
userSchema.pre("save", async function (next) {
  // 'this' refers to the current document being saved
  if (!this.isModified("password")) return next(); // only hash if password changed
  try {
    const salt = await bcrypt.genSalt(10);       // generate salt
    this.password = await bcrypt.hash(this.password, salt); // hash password
    next(); // proceed to save
  } catch (err) {
    next(err); // pass error to Mongoose
  }
});
userSchema.methods.isPasswordMatch = async function(plainPassword) {
  return await bcrypt.compare(plainPassword, this.password);
};

export const User= mongoose.model('User', userSchema)
