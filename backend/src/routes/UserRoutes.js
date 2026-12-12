import express from "express";
import UserController from "../controllers/UserController.js";
import isAdmin from "../middleware/isAdmin.js";
import authenticate from "../middleware/authenticate.js";

const router = express.Router();

router.get("/users", authenticate, isAdmin, UserController.getAll);

router.get("/users/:id", authenticate, isAdmin, UserController.getId);

router.delete("/users/:id", authenticate, isAdmin, UserController.delete);

router.put("/users/:id", authenticate, isAdmin, UserController.update);

export default router;
