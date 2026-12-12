import jwtUtil from "../utils/jwt.js";

function authenticate(req, res, next) {
	try {
		const authorization = req.headers.authorization;

		if (!authorization) {
			return res.status(401).json({
				success: false,
				message: "Token no proporcionado",
			});
		}

		const token = authorization.replace("Bearer ", "");

		const payload = jwtUtil.verifyToken(token);

		req.user = payload;

		next();
	} catch (error) {
		return res.status(401).json({
			success: false,
			message: "Token inválido",
		});
	}
}

export default authenticate;
