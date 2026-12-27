import express from 'express';
import { getMe, login, logout } from '../controllers/auth.controller.js';

const router=express.Router();

router.post("/login",login);
router.get("/logout",logout);
router.get("/get-me", getMe);

export default router;