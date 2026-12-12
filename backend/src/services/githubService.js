import { env } from "../config/env.js";

class GithubService {
	constructor() {
		this.baseUrl = env.github.apiUrl;
		this.username = env.github.username;

		this.headers = {
			Authorization: `Bearer ${env.github.token}`,
			Accept: "application/vnd.github+json",
			"X-GitHub-Api_version": "2022-11-28",
		};
	}

	async getRepositories() {
		const url = `${this.baseUrl}/users/${this.username}/repos`;

		const response = await fetch(url, {
			headers: this.headers,
		});

		if (!response.ok) {
			throw new Error(
				`GitHub API Error ${response.status} ${response.statusText}`,
			);
		}

		const repositories = await response.json();

		// Obtener los lenguajes detectados por GitHub
		const repositoriesWithLanguages = await Promise.all(
			repositories.map(async (repository) => {
				try {
					const languagesResponse = await fetch(
						repository.languages_url,
						{ headers: this.headers },
					);

					if (!languagesResponse.ok) {
						return {
							...repository,
							languages: {},
						};
					}

					const languages = await languagesResponse.json();

					return {
						...repository,
						languages,
					};
				} catch (error) {
					return {
						...repository,
						languages: {},
					};
				}
			}),
		);

		return repositoriesWithLanguages;
	}
}

export default new GithubService();
