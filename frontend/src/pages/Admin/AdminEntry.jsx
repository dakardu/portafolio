import { Navigate } from "react-router-dom";

function AdminEntry() {
	const token = localStorage.getItem("token");
	const user = localStorage.getItem("user");

	if (!token || !user) {
		return <Navigate to="/admin/login" replace />;
	}

	return <Navigate to="/admin/projects" replace />;
}

export default AdminEntry;
