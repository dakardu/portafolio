import { useNavigate } from "react-router-dom";
import "./Logout.css";

function Logout() {
	const navigate = useNavigate();

	const handleLogout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");

		navigate("/admin");
	};

	return (
		<button type="button" className="logout-button" onClick={handleLogout}>
			Cerrar sesión
		</button>
	);
}

export default Logout;
