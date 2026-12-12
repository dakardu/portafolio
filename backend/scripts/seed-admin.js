import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

import User from "../src/models/User.js";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

async function seedAdmin() {
	try {
		await mongoose.connect(MONGODB_URI, {
			dbName: process.env.DATABASE_NAME,
		});

		console.log("MongoDB conectado");

		const exists = await User.findOne({
			username: "admin",
		});

		if (exists) {
			console.log("El administrador ya existe");

			process.exit(0);
		}

		const passwordHash = await bcrypt.hash("$Ddm@6528681#", 12);

		await User.create({
			username: "dakardu",

			email: "unodago@gmail.com",

			password: passwordHash,

			role: "admin",

			active: true,
		});

		console.log("Administrador creado correctamente");

		process.exit(0);
	} catch (error) {
		console.error(error);

		process.exit(1);
	}
}

seedAdmin();
