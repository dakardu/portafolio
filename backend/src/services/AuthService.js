import bcrypt from "bcrypt";
import User from "../models/User.js";

class AuthService {
	async login(username, password) {
		const user = await User.findOne({
			username,
			active: true,
		});

		if (!user) {
			throw new Error("Usuario no encontrado");
		}

		const validPassword = await bcrypt.compare(password, user.password);

		if (!validPassword) {
			throw new Error("Contraseña incorrecta");
		}

		return user;
	}

	async register(userData) {
		const existingUser = await User.findOne({
			$or: [{ username: userData.username }, { email: userData.email }],
		});

		if (existingUser) {
			throw new Error("El usuario o el email ya existen");
		}

		const hashedPassword = await bcrypt.hash(userData.password, 10);

		const user = await User.create({
			...userData,
			password: hashedPassword,
		});

		return user;
	}
}

export default new AuthService();
