import { Schema, model } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const schema = new Schema(
   {
      name: {
         type: String,
         required: [true, "Name is required"],
         trim: true,
      },
      age: {
         type: Number,
         required: [true, "Age is required"],
         min: 18,
         max: 120,
      },
      email: {
         type: String,
         required: [true, "Email is required"],
         match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
         unique: true,
         lowercase: true,
         trim: true,
      },
      password: {
         type: String,
         required: [true, "Password is required"],
         trim: true,
         select: false,
      },
      role: {
         type: String,
         enum: ["admin", "user"],
         default: "user",
         index: true,
      },
   },
   {
      timestamps: true,
      versionKey: false,
   },
);

schema.pre("save", async function (nextHandler) {
   if (this.isModified("password")) {
      const saltRounds = Number(process.env.SALT_ROUNDS) || 10;
      this.password = await bcrypt.hash(this.password, saltRounds);
   }
   nextHandler();
});

schema.methods.matchPassword = async function (password) {
   return await bcrypt.compare(password, this.password);
};

schema.methods.generateAccessToken = function () {
   return jwt.sign(
      {
         id: this._id.toString(),
         role: this.role,
         email: this.email,
         name: this.name,
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
         expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
      },
   );
};

schema.methods.generateRefreshToken = function () {
   return jwt.sign(
      {
         id: this._id.toString(),
         role: this.role,
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
         expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
      },
   );
};

const User = model("User", schema);

export default User;
