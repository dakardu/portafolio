import "dotenv/config";
import express from "express";
import cors from "cors";

import connectDB from "./src/config/db.js";
import portafolioProjectRoutes from "./src/routes/portafolioProjectRoutes.js";
import AuthRoutes from "./src/routes/AuthRoutes.js";
import adminProjectRoutes from "./src/routes/adminProjectRoutes.js";
import UserRoutes from "./src/routes/UserRoutes.js";
import githubSyncJob from "./src/jobs/githubSyncJob.js";

const app = express();

app.use(cors());
app.use(express.json());

await connectDB();

githubSyncJob.start();
console.log("⏰ Sincronización automática programada cada hora");

app.get("/", (req, res) => {
	res.json({
		message: "Portfolio API funcionando",
	});
});

app.use("/api/projects", portafolioProjectRoutes);

app.use("/api/auth", AuthRoutes);

app.use("/api/admin", adminProjectRoutes);

app.use("/api", UserRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
	console.log(`🚀 Servidor iniciado en puerto ${PORT}`);
});
