import GithubService from "./githubService.js";
import GithubMapper from "../mappers/githubMapper.js";
import GithubRepository from "../models/GithubRepository.js";

class GithubSyncService {
	async syncRepositories() {
		const repositories = await GithubService.getRepositories();

		const mappedRepositories = repositories.map((repository) =>
			GithubMapper.map(repository),
		);

		let created = 0;
		let updated = 0;
		let unchanged = 0;

		for (const repository of mappedRepositories) {
			const existingRepository = await GithubRepository.findOne({
				githubId: repository.githubId,
			});

			if (!existingRepository) {
				await GithubRepository.create(repository);
				created++;

				continue;
			}

			const { _id, __v, createdAt, updatedAt, ...currentRepository } =
				existingRepository.toObject();

			const fieldsToCompare = [
				"name",
				"fullName",
				"description",
				"visibility",
				"htmlUrl",
				"cloneUrl",
				"sshUrl",
			];

			const hasBasicChanges = fieldsToCompare.some(
				(field) => currentRepository[field] !== repository[field],
			);

			const currentTechnical = currentRepository.technical || {};
			const newTechnical = repository.technical || {};

			const hasTechnicalChanges =
				currentTechnical.language !== newTechnical.language ||
				JSON.stringify(currentTechnical.languages || []) !==
					JSON.stringify(newTechnical.languages || []);

			const hasChanges = hasBasicChanges || hasTechnicalChanges;

			if (!hasChanges) {
				unchanged++;
				continue;
			}

			await GithubRepository.updateOne(
				{
					githubId: repository.githubId,
				},
				repository,
			);

			updated++;
		}

		return {
			total: mappedRepositories.length,
			created,
			updated,
			unchanged,
		};
	}
}

export default new GithubSyncService();
