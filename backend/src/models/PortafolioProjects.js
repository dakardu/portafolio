import mongoose from "mongoose";

/*=========================================================
=            REUSABLE SUBSCHEMAS                          =
=========================================================*/

const TechnologySchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
			maxlength: 100,
		},

		icon: {
			type: String,
			trim: true,
			maxlength: 150,
			default: "",
		},

		category: {
			type: String,
			required: true,
			trim: true,
			maxlength: 100,
		},

		level: {
			type: String,
			enum: ["Beginner", "Intermediate", "Advanced"],
			default: "Intermediate",
		},

		displayOrder: {
			type: Number,
			default: 0,
		},
	},
	{
		_id: false,
	},
);

const MediaItemSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
			maxlength: 100,
		},

		url: {
			type: String,
			required: true,
			trim: true,
			maxlength: 500,
		},

		description: {
			type: String,
			trim: true,
			maxlength: 500,
		},
	},
	{
		_id: true,
	},
);

const VideoItemSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
			maxlength: 100,
		},

		url: {
			type: String,
			required: true,
			trim: true,
			maxlength: 500,
		},

		description: {
			type: String,
			trim: true,
			maxlength: 500,
		},

		duration: {
			type: Number,
		},
	},
	{
		_id: true,
	},
);

/*=========================================================
=            PORTFOLIO PROJECT SCHEMA                     =
=========================================================*/

const PortfolioProjectSchema = new mongoose.Schema(
	{
		/*-----------------------------------------------------
    | Relationship
    ------------------------------------------------------*/

		githubRepository: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "GithubRepository",
			required: true,
			unique: true,
		},

		/*-----------------------------------------------------
    | Identity
    ------------------------------------------------------*/

		title: {
			type: String,
			required: true,
			trim: true,
			maxlength: 100,
		},

		subtitle: {
			type: String,
			trim: true,
			maxlength: 200,
		},

		slug: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
			maxlength: 100,
		},

		/*-----------------------------------------------------
    | Content
    ------------------------------------------------------*/

		summary: {
			type: String,
			required: true,
			trim: true,
			maxlength: 500,
		},

		description: {
			type: String,
			trim: true,
			maxlength: 5000,
		},

		/*-----------------------------------------------------
    | Project Status
    ------------------------------------------------------*/

		complexity: {
			type: String,
			enum: ["Beginner", "Intermediate", "Advanced"],
			default: "Intermediate",
		},

		status: {
			type: String,
			enum: ["Completed", "In Progress", "Maintenance", "Archived"],
			default: "In Progress",
		},

		featured: {
			type: Boolean,
			default: false,
		},

		published: {
			type: Boolean,
			default: false,
		},

		displayOrder: {
			type: Number,
			default: 0,
		},

		/*-----------------------------------------------------
    | Technologies
    ------------------------------------------------------*/

		technologies: [TechnologySchema],

		/*-----------------------------------------------------
    | Architecture
    ------------------------------------------------------*/

		architecture: {
			pattern: {
				type: String,
				trim: true,
			},

			description: {
				type: String,
				trim: true,
			},

			highlights: [
				{
					type: String,
					trim: true,
				},
			],
		},

		/*-----------------------------------------------------
    | Media
    ------------------------------------------------------*/

		media: {
			coverImage: MediaItemSchema,

			gallery: [MediaItemSchema],

			diagrams: [MediaItemSchema],

			videos: [VideoItemSchema],
		},

		showInPortafolio: {
			type: Boolean,
			default: false,
		},

		syncWithGithub: {
			type: Boolean,
			default: false,
		},

		syncPending: {
			type: Boolean,
			default: false,
		},
	},
	{
		timestamps: true,

		versionKey: false,

		collection: "portafolio_projects",
	},
);

PortfolioProjectSchema.index({ featured: 1 });

PortfolioProjectSchema.index({ published: 1 });

PortfolioProjectSchema.index({ displayOrder: 1 });

PortfolioProjectSchema.index({ status: 1 });

export default mongoose.model("PortafolioProjects", PortfolioProjectSchema);
