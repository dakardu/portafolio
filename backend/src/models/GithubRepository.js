import mongoose from "mongoose";

const GithubRepositorySchema = new mongoose.Schema(
	{
		// ===========================
		// IDENTIFICACIÓN
		// ===========================

		githubId: {
			type: Number,
			required: true,
			unique: true,
			immutable: true,
		},

		nodeId: {
			type: String,
			required: true,
		},

		name: {
			type: String,
			required: true,
			trim: true,
		},

		fullName: {
			type: String,
			required: true,
			trim: true,
		},

		owner: {
			login: {
				type: String,
				required: true,
			},

			avatarUrl: {
				type: String,
			},

			profileUrl: {
				type: String,
			},
		},

		// ===========================
		// INFORMACIÓN GENERAL
		// ===========================

		description: {
			type: String,
			default: "",
		},

		visibility: {
			type: String,
			enum: ["public", "private"],
			required: true,
		},

		defaultBranch: {
			type: String,
			default: "main",
		},

		homepage: {
			type: String,
			default: "",
		},

		htmlUrl: {
			type: String,
			required: true,
		},

		cloneUrl: {
			type: String,
			required: true,
		},

		sshUrl: {
			type: String,
			required: true,
		},

		archived: {
			type: Boolean,
			default: false,
		},

		disabled: {
			type: Boolean,
			default: false,
		},

		// ===========================
		// FECHAS DE GITHUB
		// ===========================

		dates: {
			createdAt: Date,

			updatedAt: Date,

			pushedAt: Date,
		},

		// ===========================
		// INFORMACIÓN TÉCNICA
		// ===========================

		technical: {
			language: {
				type: String,
				default: "",
			},

			languages: [
				{
					name: {
						type: String,
						required: true,
					},
					bytes: {
						type: Number,
						default: 0,
					},
					percentage: {
						type: Number,
						default: 0,
					},
				},
			],

			topics: {
				type: [String],
				default: [],
			},

			license: {
				key: String,

				name: String,

				url: String,
			},

			fork: {
				type: Boolean,
				default: false,
			},
		},

		// ===========================
		// ESTADÍSTICAS
		// ===========================

		stats: {
			stars: {
				type: Number,
				default: 0,
			},

			forks: {
				type: Number,
				default: 0,
			},

			watchersCount: {
				type: Number,
				default: 0,
			},

			openIssues: {
				type: Number,
				default: 0,
			},
		},

		// ===========================
		// SINCRONIZACIÓN
		// ===========================

		sync: {
			status: {
				type: String,
				enum: ["pending", "success", "error"],
				default: "pending",
			},

			lastSyncAt: Date,

			source: {
				type: String,
				default: "github",
			},

			etag: String,

			lastError: String,
		},
	},
	{
		timestamps: true,
		collection: "github_repositories",
	},
);

// ===========================
// ÍNDICES
// ===========================

GithubRepositorySchema.index({ fullName: 1 });

GithubRepositorySchema.index({ "owner.login": 1 });

GithubRepositorySchema.index({ "sync.status": 1 });

export default mongoose.model("GithubRepository", GithubRepositorySchema);
