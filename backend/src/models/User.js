import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
	{
		username: {
			type: String,
			required: true,
			unique: true,
			trim: true,
			maxlength: 100,
		},

		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},

		password: {
			type: String,
			required: true,
		},

		role: {
			type: String,
			enum: ["admin", "editor", "user"],
			default: "user",
		},

		active: {
			type: Boolean,
			default: true,
		},
	},
	{
		timestamps: true,
		collection: "users",
	},
);

export default mongoose.model("User", UserSchema);
