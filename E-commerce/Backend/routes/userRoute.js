import express from "express";
import { AdminLogin, LoginUser, RegisterUser } from "../controllers/usercontroller.js";

const userrouter = express.Router();

userrouter.post("/register", RegisterUser);
userrouter.post("/login", LoginUser);
userrouter.post("/adminlogin", AdminLogin);

export default userrouter;  