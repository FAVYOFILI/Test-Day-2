import express, { Router } from "express";

import {
  deleteAll,
  deleteOne,
  GetAll,
  GetOne,
  LoginUser,
  SignUp,
  UpdateUser,
} from "../controller/userController";

export const UserRouter: Router = express.Router();

UserRouter.post("/Signup", SignUp);
UserRouter.post("/Login", LoginUser);
UserRouter.get("/Getone/:id", GetOne);
UserRouter.get("/GetAll", GetAll);
UserRouter.patch("/Update/:id", UpdateUser);
UserRouter.delete("/DeleteOne/:id", deleteOne);
UserRouter.delete("/DeleteAll", deleteAll);
