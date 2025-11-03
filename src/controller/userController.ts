import { IUser, Usermodel } from "../model/userModel";
import argon2 from "argon2";
import { Request, Response } from "express";

export const SignUp = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      fullName,
      email,
      password,
      phoneNumber,
      userName,
      age,
      country,
      state,
      confirmPassword,
      city,
      address,
    } = req.body;
    if (
      !fullName ||
      !email ||
      !password ||
      !phoneNumber ||
      !userName ||
      !age ||
      !country ||
      !state ||
      !city ||
      !confirmPassword ||
      !address
    ) {
      res.status(400).json({ message: "All fields are required" });
    }
    const hashPassword = await argon2.hash(password);
    const createUser = await Usermodel.create({
      fullName,
      email,
      password: hashPassword,
      phoneNumber,
      userName,
      age,
      country,
      state,
      confirmPassword,
      city,
      address,
    });
    const checkUserExists = await Usermodel.findOne({ email });
    if (!checkUserExists) {
      res.status(400).json({ message: "User already exists" });
      return;
    }
    res
      .status(201)
      .json({ message: "User created successfully", data: createUser });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const LoginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body as Pick<IUser, "email" | "password">;
    if (!email || !password) {
      res.status(400).json({ message: "All fields are required" });
    }
    const checkLogin = await Usermodel.findOne({ email });
    if (!checkLogin) {
      res.status(400).json({ message: "Invalid email" });
      return;
    }
    const isMatch = await argon2.verify(checkLogin.password, password);
    if (!isMatch) {
      res.status(400).json({ message: "Invalid password" });
    }
    res.status(200).json({
      message: "Login successful",
      email: checkLogin.email,
      password: checkLogin.password,
    });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const GetAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const getAllUsers = await Usermodel.find();
    if (!getAllUsers) {
      res.status(404).json({ message: "Users not found" });
    }
    res
      .status(200)
      .json({ message: "Users gotten successfully", data: getAllUsers });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const GetOne = async (req: Request, res: Response): Promise<void> => {
  try {
    const getOneUser = await Usermodel.findById(req.params.id);
    if (!getOneUser) {
      res.status(404).json({ message: "User not found" });
    }
    res
      .status(200)
      .json({ message: "User gotten successfully", data: getOneUser });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const UpdateUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      fullName,
      email,
      password,
      phoneNumber,
      userName,
      age,
      country,
      state,
      confirmPassword,
      city,
      address,
    } = req.body as Partial<IUser>;

    const updateUser = await Usermodel.findByIdAndUpdate(
      req.params.id,
      {
        fullName,
        email,
        password,
        phoneNumber,
        userName,
        age,
        country,
        state,
        confirmPassword,
        city,
        address,
      },
      { new: true }
    );

    if (!updateUser) {
      res.status(404).json({ message: "User not found" });
    }
    res
      .status(200)
      .json({ message: "User updated successfully", data: updateUser });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const deleteAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const deleteAllUser = await Usermodel.deleteMany();

    if (!deleteAllUser) {
      res.status(404).json({ message: "Users not found" });
    }

    res.status(200).json({ message: "Users deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};

export const deleteOne = async (req: Request, res: Response): Promise<void> => {
  try {
    const deleteOneUser = await Usermodel.findByIdAndDelete(req.params.id);
    if (!deleteOneUser) {
      res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
