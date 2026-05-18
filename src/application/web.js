import express from "express";
import cors from "cors";
import { userRouter } from "../routes/user-route.js";
import { errorMiddleware } from "../middleware/error-middleware.js";
import { adminRouter } from "../routes/admin-route.js";
import cookieParser from "cookie-parser";

export const web = new express();

web.use(
  cors({
    origin:
      "http://localhost:3000" /* isi dengan alamat localhost front-end dev project */,
    credentials: true,
  }),
);

web.use(cookieParser(process.env.SECRET_KEY));

web.use(express.json());
web.use(userRouter);
web.use(adminRouter);
web.use(errorMiddleware);
