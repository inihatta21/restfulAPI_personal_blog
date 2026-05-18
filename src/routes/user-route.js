import express from "express";
import userController from "../controller/user-controller.js";

const userRouter = express.Router();

userRouter.get("/api/biodata/:id", userController.biodata);
userRouter.get("/api/project", userController.allProject);
userRouter.get("/api/project/:id", userController.project);

export { userRouter };
