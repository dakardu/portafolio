const requiredEnvVars = ["GITHUB_TOKEN", "GITHUB_USERNAME", "GITHUB_API_URL"];

for (const variable of requiredEnvVars) {
	if (!process.env[variable]) {
		throw new Error(`Missing required enviroment variable: ${variable}`);
	}
}

export const env = {
	database: {
		uri: process.env.MONGODB_URI,
		name: process.env.DATABASE_NAME,
	},

	github: {
		token: process.env.GITHUB_TOKEN,
		username: process.env.GITHUB_USERNAME,
		apiUrl: process.env.GITHUB_API_URL,
	},
};
