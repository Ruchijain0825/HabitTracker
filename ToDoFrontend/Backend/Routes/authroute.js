import express from "express";
import { logincontroller, registercontroller } from '../Controllers/Todocontroller.js'
const router = express.Router();
router.post("/register",registercontroller);
router.post("/login",logincontroller);
export default router;

