import { useEffect, useState } from "react";
import { getProjects } from "../../api/projectService";
import ProjectGrid from "../../components/projects/ProjectGrid/ProjectGrid";
import PageBreadcrumb from "../../components/common/PageBreadcrumb/PageBreadcrumb";
import "./Projects.css";

function Projects() {
	const [projects, setProjects] = useState([]);

	useEffect(() => {
		document.title = "Projects | dagoberto.dev";

		const loadProjects = async () => {
			try {
				const data = await getProjects();
				setProjects(data);
			} catch (error) {
				console.error(error);
			}
		};

		loadProjects();
	}, []);

	return (
		<main className="projects-page">
			<section className="projects-intro">
				<PageBreadcrumb items={["Portfolio", "Projects"]} />

				<h1>Proyectos &amp; Laboratorios</h1>

				<h2>
					De la infraestructura a la nube. De la teoría a la práctica.
				</h2>

				<p>
					Aquí encontrarás proyectos reales, laboratorios técnicos y
					arquitecturas que desarrollo para profundizar en
					administración de sistemas, cloud computing y automatización
					DevOps.
				</p>

				<div className="projects-tags">
					<span>Cloud Infrastructure</span>
					<span>DevOps</span>
					<span>System Administration</span>
					<span>Automation</span>
				</div>
			</section>

			<ProjectGrid projects={projects} />
		</main>
	);
}

export default Projects;
