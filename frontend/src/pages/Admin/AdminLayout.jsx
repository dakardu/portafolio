import { Outlet } from "react-router-dom";
import Logout from "../../components/auth/Logout";
import "./AdminLayout.css";

function Adminlayout() {
	const user = JSON.parse(localStorage.getItem("user"));

	return (
		<div className="admin-layout">
			<header className="admin-toolbar">
				<h1>Panel de Administración</h1>

				<div className="admin-user">
					<span className="admin-username">{user?.username}</span>

					<Logout />
				</div>
			</header>

			<main className="admin-content">
				<Outlet />
			</main>
		</div>
	);
}

export default Adminlayout;
