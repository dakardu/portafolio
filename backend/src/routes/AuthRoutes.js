import express from "express";
import AuthController from "../controllers/AuthController.js";
import authenticate from "../middleware/authenticate.js";
import isAdmin from "../middleware/isAdmin.js";

const router = express.Router();

router.post("/login", AuthController.login);

router.post("/register", authenticate, isAdmin, AuthController.register);

export default router;
