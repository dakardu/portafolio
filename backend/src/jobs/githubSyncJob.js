import cron from "node-cron";
import portafolioProjectSyncService from "../services/portafolioProjectSyncService.js";

const githubSyncJob = cron.schedule(
	"0 * * * *",
	async () => {
		try {
			console.log("🔄 Iniciando sincronización automática...");

			const result = await portafolioProjectSyncService.syncProjects();

			console.log("✅ Sincronización automática completada:", result);
		} catch (error) {
			console.error("❌ Error en la sincronización automática:", error);
		}
	},
	{
		timezone: "Europe/Madrid",
	},
);

export default githubSyncJob;
