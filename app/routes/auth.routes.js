import express from "express";
import * as userController from "../controllers/auth.controller.js";

const userRouter = express.Router();

userRouter.post("/auth/google/login", userController.login);

export default userRouter;