import express from "express";
import adminController from "../controller/admin-controller.js";
import { authMiddleware } from "../middleware/auth-middleware.js";

const adminRouter = express.Router();

adminRouter.post("/api/admin/login", adminController.login);

adminRouter.use(authMiddleware)

adminRouter.patch("/api/admin/update/biodata", adminController.updateBiodata)
adminRouter.patch("/api/admin/update/project/:id", adminController.updateProject)
adminRouter.delete("/api/admin/delete/project/:id", adminController.deleteProject)
adminRouter.post("/api/admin/create/project", adminController.createProject)
adminRouter.delete("/api/admin/logout", adminController.logout)


export { adminRouter };
