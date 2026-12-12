import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAdminProjects, syncProjects } from "../../api/projectService";
import ProjectList from "../../components/admin/ProjectList/ProjectList";
import PageBreadcrumb from "../../components/common/PageBreadcrumb/PageBreadcrumb";
import "./AdminProjects.css";

function AdminProjects() {
	const [projects, setProjects] = useState([]);
	const [syncing, setSyncing] = useState(false);
	const [syncMessage, setSyncMessage] = useState("");
	const [syncStatus, setSyncStatus] = useState("");
	const navigate = useNavigate();

	useEffect(() => {
		document.title = "Admin | dagoberto.dev";

		const loadProjects = async () => {
			try {
				const data = await getAdminProjects();
				setProjects(data);
			} catch (error) {
				console.error(error);
			}
		};

		loadProjects();
	}, []);

	const handleEdit = (project) => {
		navigate(`/admin/projects/${project._id}/edit`);
	};

	const handleSync = async () => {
		if (syncing) return;

		try {
			setSyncing(true);
			setSyncMessage("");
			setSyncStatus("loading");

			const result = await syncProjects();
			const data = await getAdminProjects();

			setProjects(data);

			setSyncStatus("success");
			setSyncMessage(
				`Sincronización completada. GitHub: ${result.github?.created ?? 0} creados, ${result.github?.updated ?? 0} actualizados. Portfolio: ${result.portfolio?.created ?? 0} creados, ${result.portfolio?.updated ?? 0} actualizados.`,
			);
		} catch (error) {
			console.error("Error al sincronizar proyectos:", error);

			setSyncStatus("error");
			setSyncMessage(
				error.response?.data?.message ||
					"Error al sincronizar los proyectos.",
			);
		} finally {
			setSyncing(false);
		}
	};

	return (
		<>
			<div className="admin-breadcrumb">
				<PageBreadcrumb items={["Portfolio", "Admin"]} />
			</div>

			<div className="admin-page">
				<h1 className="admin-title">Project Administration</h1>

				<div className="admin-sync">
					<div className="admin-sync-actions">
						<button
							type="button"
							className="sync-button"
							onClick={handleSync}
							disabled={syncing}
						>
							{syncing ? "⟳ Sincronizando..." : "↻ SYNC"}
						</button>

						<span className="admin-sync-hint">
							Sincroniza los repositorios de GitHub con el
							portfolio.
						</span>
					</div>

					{syncMessage && (
						<div
							className={`sync-message sync-message--${syncStatus}`}
							role={syncStatus === "error" ? "alert" : "status"}
						>
							{syncStatus === "success" && (
								<span aria-hidden="true">✓ </span>
							)}
							{syncStatus === "error" && (
								<span aria-hidden="true">⚠ </span>
							)}
							{syncMessage}
						</div>
					)}
				</div>

				<div className="admin-project-list">
					<ProjectList projects={projects} onEdit={handleEdit} />
				</div>
			</div>
		</>
	);
}

export default AdminProjects;
