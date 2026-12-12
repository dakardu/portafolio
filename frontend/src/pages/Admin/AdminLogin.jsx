import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../api/authService";
import "./AdminLogin.css";

function AdminLogin() {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [errorMessage, setErrorMessage] = useState("");
	const [loading, setLoading] = useState(false);

	const navigate = useNavigate();

	const handleSubmit = async (event) => {
		event.preventDefault();

		if (loading) return;

		try {
			setLoading(true);
			setErrorMessage("");

			const data = await login({
				username,
				password,
			});

			localStorage.setItem("token", data.token);
			localStorage.setItem("user", JSON.stringify(data.user));

			navigate("/admin/projects");
		} catch (error) {
			console.error("Error al iniciar sesión:", error);

			if (
				error.response?.status === 401 ||
				error.response?.status === 400
			) {
				setErrorMessage(
					"Usuario o contraseña incorrectos. Verifica tus credenciales e inténtalo de nuevo.",
				);
			} else {
				setErrorMessage(
					"No se pudo conectar con el servidor. Inténtalo de nuevo más tarde.",
				);
			}
		} finally {
			setLoading(false);
		}
	};

	const handleCredentialsChange = (setter) => (event) => {
		setter(event.target.value);

		if (errorMessage) {
			setErrorMessage("");
		}
	};

	return (
		<main className="admin-login-page">
			<section className="admin-login-card">
				<h1>Admin Login</h1>

				<form onSubmit={handleSubmit}>
					<div className="form-group">
						<label htmlFor="username">Usuario</label>

						<input
							id="username"
							type="text"
							value={username}
							onChange={handleCredentialsChange(setUsername)}
							autoComplete="username"
							required
						/>
					</div>

					<div className="form-group">
						<label htmlFor="password">Contraseña</label>

						<input
							id="password"
							type="password"
							value={password}
							onChange={handleCredentialsChange(setPassword)}
							autoComplete="current-password"
							required
						/>
					</div>

					{errorMessage && (
						<p className="admin-login-error" role="alert">
							{errorMessage}
						</p>
					)}

					<button type="submit" disabled={loading}>
						{loading ? "Iniciando sesión..." : "Iniciar sesión"}
					</button>
				</form>
			</section>
		</main>
	);
}

export default AdminLogin;
