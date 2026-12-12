import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import "./ProjectCard.css";

function ProjectCard({ project }) {
	const languages = project.githubRepository?.technical?.languages || [];

	return (
		<article className="project-card">
			<header className="project-card-header">
				<div>
					<h2>{project.title}</h2>

					{project.subtitle && (
						<p className="project-subtitle">{project.subtitle}</p>
					)}
				</div>

				<span className="project-status">{project.status}</span>
			</header>

			{project.summary && (
				<p className="project-summary">{project.summary}</p>
			)}

			<p className="project-description">
				{project.description || "Sin descripción disponible."}
			</p>

			<footer className="project-card-footer">
				{project.technologies?.length > 0 && (
					<section className="project-section">
						<h3>Tecnologías utilizadas</h3>

						<div className="project-technologies">
							{project.technologies.map((technology, index) => {
								const name = technology.name?.trim();
								const iconName =
									technology.icon ||
									(name
										? `devicon:${name.toLowerCase().replace(/[^a-z0-9]/g, "")}`
										: null);

								return (
									<div
										className="project-technology"
										key={`${name}-${index}`}
									>
										{iconName && (
											<Icon
												icon={iconName}
												width="36"
												height="36"
												aria-hidden="true"
											/>
										)}
										<strong>{name}</strong>
									</div>
								);
							})}
						</div>
					</section>
				)}

				{languages.length > 0 && (
					<section className="project-section">
						<h3>Lenguajes detectados por GitHub</h3>

						<div className="project-languages">
							{languages.map((language) => (
								<div
									className="project-language"
									key={language.name}
								>
									<div className="project-language-info">
										<span>{language.name}</span>
										<strong>
											{Number(
												language.percentage,
											).toFixed(2)}
											%
										</strong>
									</div>

									<div className="project-language-bar">
										<div
											className="project-language-progress"
											style={{
												width: `${language.percentage}%`,
											}}
										/>
									</div>
								</div>
							))}
						</div>
					</section>
				)}

				<div className="project-card-footer-info">
					<span>
						<strong>Dificultad:</strong> {project.complexity}
					</span>

					{project.githubRepository?.htmlUrl && (
						<a
							href={project.githubRepository.htmlUrl}
							className="github-repository-link"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Ir al repositorio en GitHub"
							title="Ir al repositorio en GitHub"
						>
							<Icon icon="mdi:github" width="22" height="22" />
							<span>Ir al repositorio</span>
						</a>
					)}
				</div>

				<div className="project-card-details">
					<Link
						to={`/projects/${project.slug}`}
						className="project-details-link"
					>
						Ver detalles
					</Link>
				</div>
			</footer>
		</article>
	);
}

export default ProjectCard;
