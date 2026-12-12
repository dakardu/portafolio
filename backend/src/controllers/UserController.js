import UserService from "../services/UserService.js";

class UserController {
	async getAll(req, res) {
		try {
			const users = await UserService.getAll();

			res.status(200).json(users);
		} catch (error) {
			res.status(500).json({
				success: false,
				message: error.message,
			});
		}
	}

	async getId(req, res) {
		try {
			const { id } = req.params;

			const user = await UserService.getId(id);

			if (!user) {
				return res.status(404).json({
					success: false,
					message: "Usuario no encontrado",
				});
			}

			res.status(200).json(user);
		} catch (error) {
			res.status(500).json({
				success: false,
				message: error.message,
			});
		}
	}

	async delete(req, res) {
		try {
			const { id } = req.params;

			const user = await UserService.delete(id);

			if (!user) {
				return res.status(404).json({
					success: false,
					message: "Usuario eliminado correctamente",
				});
			}

			res.status(200).json(user);
		} catch (error) {
			res.status(500).json({
				success: false,
				message: error.message,
			});
		}
	}

	async update(req, res) {
		try {
			const { id } = req.params;

			const user = await UserService.update(id, req.body);

			if (!user) {
				return res.status(404).json({
					success: false,
					message: "Usuario no encontrado",
				});
			}

			res.status(200).json(user);
		} catch (error) {
			res.status(500).json({
				success: false,
				message: error.message,
			});
		}
	}
}

export default new UserController();
