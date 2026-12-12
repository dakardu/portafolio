import portafolioProjectService from "../services/portafolioProjectService.js";
import portafolioProjectSyncService from "../services/portafolioProjectSyncService.js";

class PortafolioProjectController {
	async getAll(req, res) {
		try {
			const projects = await portafolioProjectService.getAll();

			res.status(200).json(projects);
		} catch (error) {
			res.status(500).json({
				message: "Error al obtener los proyectos.",
				error: error.message,
			});
		}
	}

	async getAllAdmin(req, res) {
		try {
			const projects = await portafolioProjectService.getAllAdmin();

			res.status(200).json(projects);
		} catch (error) {
			res.status(500).json({
				message: "Error al obtener todos los proyectos.",
				error: error.message,
			});
		}
	}

	async getById(req, res) {
		try {
			const { id } = req.params;

			const project = await portafolioProjectService.getById(id);

			if (!project) {
				return res.status(404).json({
					message: "Proyecto no encontrado.",
				});
			}

			res.status(200).json(project);
		} catch (error) {
			res.status(500).json({
				message: "Error al obtener el proyecto.",
				error: error.message,
			});
		}
	}

	async getBySlug(req, res) {
		try {
			const { slug } = req.params;

			const project = await portafolioProjectService.getBySlug(slug);

			if (!project) {
				return res.status(404).json({
					message: "Proyecto no encontrado.",
				});
			}

			res.status(200).json(project);
		} catch (error) {
			res.status(500).json({
				message: "Error al obtener el proyecto.",
				error: error.message,
			});
		}
	}

	async update(req, res) {
		try {
			const { id } = req.params;

			const project = await portafolioProjectService.update(id, {
				...req.body,
				syncPending: true,
			});

			if (!project) {
				return res.status(404).json({
					message: "Proyecto no encontrado.",
				});
			}

			res.status(200).json(project);
		} catch (error) {
			res.status(500).json({
				message: "Error al actualizar el proyecto.",
				error: error.message,
			});
		}
	}

	async delete(req, res) {
		try {
			const { id } = req.params;

			const project = await portafolioProjectService.delete(id);

			if (!project) {
				return res.status(404).json({
					message: "Proyecto no encontrado.",
				});
			}

			res.status(200).json({
				message: "Proyecto eliminado correctamente.",
			});
		} catch (error) {
			res.status(500).json({
				message: "Error al eliminar el proyecto.",
				error: error.message,
			});
		}
	}

	static async sync(req, res) {
		try {
			const result = await portafolioProjectSyncService.syncProjects();

			res.status(200).json({
				message: "Sincronización completa",
				...result,
			});
		} catch (error) {
			console.log("Error sincronizando los proyectos", error);

			res.status(500).json({
				message: "Error durante la sincronización",
				error: error.message,
			});
		}
	}
}

export default new PortafolioProjectController();
