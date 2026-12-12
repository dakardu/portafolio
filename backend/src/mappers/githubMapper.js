class GithubMapper {
	map(repository) {
		// Convertir los lenguajes de GitHub y calcular porcentajes
		const languageEntries = Object.entries(repository.languages || {});

		const totalBytes = languageEntries.reduce(
			(total, [, bytes]) => total + bytes,
			0,
		);

		const languages = languageEntries.map(([name, bytes]) => ({
			name,
			bytes,
			percentage:
				totalBytes > 0
					? Number(((bytes / totalBytes) * 100).toFixed(2))
					: 0,
		}));

		return {
			githubId: repository.id,
			nodeId: repository.node_id,

			name: repository.name,
			fullName: repository.full_name,
			description: repository.description,
			visibility: repository.visibility,

			htmlUrl: repository.html_url,
			cloneUrl: repository.clone_url,
			sshUrl: repository.ssh_url,

			owner: {
				login: repository.owner.login,
			},

			// INFORMACIÓN TÉCNICA
			technical: {
				language: repository.language || "",
				languages,
			},
		};
	}
}

export default new GithubMapper();
