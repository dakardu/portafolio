class PortfolioProjectMapper {
	map(repository) {
		return {
			githubRepository: repository._id,

			title: repository.name,

			subtitle: "",

			slug: repository.name
				.toLowerCase()
				.normalize("NFD")
				.replace(/[\u0300-\u036f]/g, "")
				.replace(/[^a-z0-9]+/g, "-")
				.replace(/^-|-$/g, ""),

			summary: repository.description || "Sin descripción",

			description: repository.description || "",

			complexity: "Intermediate",

			status: "In Progress",

			featured: false,

			published: false,

			displayOrder: 0,

			technologies: [],

			architecture: {
				pattern: "",
				description: "",
				highlights: [],
			},

			media: {
				gallery: [],
				diagrams: [],
				videos: [],
			},

			showInPortafolio: false,
			syncWithGithub: false,
		};
	}
}

export default new PortfolioProjectMapper();
