import express from "express";
import { login } from "../controllers/authController.js";

const router = express.Router();    

router.post('/auth/login', login);
// router.post('/register', registerUser);

export default router;