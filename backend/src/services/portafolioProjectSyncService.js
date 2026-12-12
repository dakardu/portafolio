import PortafolioProjects from "../models/PortafolioProjects.js";
import GithubRepository from "../models/GithubRepository.js";
import PortafolioProjectMapper from "../mappers/portafolioProjectMapper.js";
import githubSyncService from "./githubSyncService.js";

class PortafolioProjectSyncService {
	async syncProjects() {
		// 1. Sincronizar los datos de los repositorios desde GitHub.
		const githubSyncResult = await githubSyncService.syncRepositories();

		// 2. Obtener los repositorios sincronizados.
		const repositories = await GithubRepository.find();

		const total = repositories.length;

		let created = 0;
		let updated = 0;
		let unchanged = 0;

		// 3. Crear proyectos nuevos y contabilizar los editados.
		for (const repository of repositories) {
			const mappedProject = PortafolioProjectMapper.map(repository);

			const existingProject = await PortafolioProjects.findOne({
				githubRepository: repository._id,
			});

			if (!existingProject) {
				await PortafolioProjects.create(mappedProject);
				created++;
				continue;
			}

			const slugChanged = existingProject.slug !== mappedProject.slug;

			if (existingProject.syncPending) {
				const updateData = {
					syncPending: false,
				};

				if (slugChanged) {
					updateData.slug = mappedProject.slug;
				}

				await PortafolioProjects.updateOne(
					{ _id: existingProject._id },
					{ $set: updateData },
				);

				updated++;
				continue;
			}

			if (slugChanged) {
				await PortafolioProjects.updateOne(
					{ _id: existingProject._id },
					{ $set: { slug: mappedProject.slug } },
				);

				updated++;
				continue;
			}

			unchanged++;
		}

		// 4. Devolver el resultado de ambas sincronizaciones.
		return {
			github: githubSyncResult,
			portfolio: {
				total,
				created,
				updated,
				unchanged,
			},
		};
	}
}

export default new PortafolioProjectSyncService();
