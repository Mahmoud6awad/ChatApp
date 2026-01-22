import express from "express";
import { updateProfile, checkAuth } from "../controllers/userController.js";
import { login, signUp } from "../controllers/userController.js";
import { protectRoute } from "./../middelware/auth.js";

const userRoute = express.Router();

userRoute.post("/signup", signUp);
userRoute.post("/login", login);
userRoute.put("/update-profile", protectRoute, updateProfile);
userRoute.get("/check", protectRoute, checkAuth);

export default userRoute;
