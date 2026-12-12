import express from "express";
import portafolioProjectController from "../controllers/portafolioProjectController.js";

const router = express.Router();

// Obtener todos los proyectos
router.get("/", portafolioProjectController.getAll);

// Obtener un proyecto por ID
router.get("/:id", portafolioProjectController.getById);

// Obtener un proyecto por slug
router.get("/slug/:slug", portafolioProjectController.getBySlug);

// Actualizar un proyecto
router.put("/:id", portafolioProjectController.update);

// Eliminar un proyecto
router.delete("/:id", portafolioProjectController.delete);

export default router;
