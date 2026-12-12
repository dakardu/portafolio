import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
	const token = localStorage.getItem("token");
	const user = localStorage.getItem("user");

	if (!token || !user) {
		return <Navigate to="/admin/login" replace />;
	}

	const parsedUser = JSON.parse(user);

	if (parsedUser.role !== "admin") {
		return <Navigate to="/admin/login" replace />;
	}

	return <Outlet />;
}

export default ProtectedRoute;
