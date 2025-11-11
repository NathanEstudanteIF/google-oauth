import express from "express";
import * as userController from "../controllers/auth.controller.js";

const userRouter = express.Router();

userRouter.get("/google", userController.googleAuthLogin);
userRouter.get("/callback", userController.googleAuthCallback);
userRouter.get("/success", userController.googleAuthSuccess);

export default userRouter;