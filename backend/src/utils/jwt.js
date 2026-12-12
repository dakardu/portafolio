import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

class jwtUtil {
	generateToken(user) {
		const payload = {
			id: user._id,
			username: user.username,
			role: user.role,
		};

		return jwt.sign(
			payload,

			JWT_SECRET,

			{
				expiresIn: "7d",
			},
		);
	}

	verifyToken(token) {
		return jwt.verify(token, JWT_SECRET);
	}
}

export default new jwtUtil();
