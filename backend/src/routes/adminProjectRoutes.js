import express from "express";
import portafolioProjectSyncService from "../services/portafolioProjectSyncService.js";
import PortafolioProjectController from "../controllers/portafolioProjectController.js";
import authenticate from "../middleware/authenticate.js";
import isAdmin from "../middleware/isAdmin.js";

const router = express.Router();

router.get(
	"/projects",
	authenticate,
	isAdmin,
	PortafolioProjectController.getAllAdmin,
);

router.post("/projects/sync", authenticate, isAdmin, async (req, res, next) => {
	try {
		const result = await portafolioProjectSyncService.syncProjects();

		res.status(200).json(result);
	} catch (error) {
		next(error);
	}
});

export default router;
