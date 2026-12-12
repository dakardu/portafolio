import AuthService from "../services/AuthService.js";
import jwtUtil from "../utils/jwt.js";

class AuthController {
	async login(req, res) {
		try {
			const { username, password } = req.body;

			const user = await AuthService.login(username, password);

			const token = jwtUtil.generateToken(user);

			res.status(200).json({
				success: true,
				message: "Login correcto",
				token,
				user: {
					id: user.id,
					username: user.username,
					email: user.email,
					role: user.role,
				},
			});
		} catch (error) {
			res.status(401).json({
				success: false,
				message: error.message,
			});
		}
	}

	async register(req, res) {
		try {
			const user = await AuthService.register(req.body);

			res.status(201).json({
				success: true,
				message: "Usuario creado correctamente",
				user: {
					id: user._id,
					username: user.username,
					email: user.email,
					role: user.role,
				},
			});
		} catch (error) {
			res.status(400).json({
				success: false,
				message: error.message,
			});
		}
	}
}

export default new AuthController();
