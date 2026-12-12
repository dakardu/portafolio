import PortafolioProjects from "../models/PortafolioProjects.js";
import "../models/GithubRepository.js";

class PortafolioProjectService {
	async getAll() {
		return await PortafolioProjects.find({
			published: true,
			showInPortafolio: true,
		})
			.populate("githubRepository")
			.sort({
				displayOrder: 1,
				title: 1,
			});
	}

	async getAllAdmin() {
		return await PortafolioProjects.find()
			.populate("githubRepository")
			.sort({
				displayOrder: 1,
				title: 1,
			});
	}

	async getById(id) {
		return await PortafolioProjects.findById(id).populate(
			"githubRepository",
		);
	}

	async getBySlug(slug) {
		return await PortafolioProjects.findOne({
			slug,
			published: true,
			showInPortafolio: true,
		}).populate("githubRepository");
	}

	async update(id, projectData) {
		return await PortafolioProjects.findByIdAndUpdate(id, projectData, {
			new: true,
			runValidators: true,
		}).populate("githubRepository");
	}

	async delete(id) {
		return await PortafolioProjects.findByIdAndDelete(id);
	}
}

export default new PortafolioProjectService();
