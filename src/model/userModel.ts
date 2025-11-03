import "dotenv/config";
import mongoose, { model, Schema } from "mongoose";

export interface IUser extends Document {
  address: string;
  city: string;
  fullName: string;
  password: string;
  email: string;
  phoneNumber: string;
  userName: string;
  confirmPassword: string;
  age: string;
  country: string;
  state: string;
}

const UserSchema = new mongoose.Schema<IUser>({
  address: { type: String, required: true },
  city: { type: String, required: true },
  fullName: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true, unique: true },
  userName: { type: String, required: true, unique: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  age: { type: String, required: true },
  confirmPassword: { type: String, required: true },
});

export const Usermodel = mongoose.model<IUser>("MyUser", UserSchema);
