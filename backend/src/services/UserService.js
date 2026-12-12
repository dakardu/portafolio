import User from "../models/User.js";

class UserService {
	async getAll() {
		const users = await User.find();
		return users;
	}

	async getId(id) {
		const user = await User.findById(id);
		return user;
	}

	async delete(id) {
		const user = await User.findByIdAndDelete(id);
		return user;
	}

	async update(id, data) {
		const { email, active } = data;

		const user = await User.findByIdAndUpdate(
			id,
			{
				email,
				active,
			},
			{
				new: true,
			},
		);
		return user;
	}
}

export default new UserService();
