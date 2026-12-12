import { Icon } from "@iconify/react";
import "./ProjectItem.css";

function ProjectItem({ project, onEdit }) {
	const languages = project.githubRepository?.technical?.languages || [];

	return (
		<article className="project-item">
			<header className="project-item-header">
				<div className="project-item-heading">
					<h2 className="project-item-title">{project.title}</h2>

					{project.subtitle && (
						<p className="project-item-subtitle">
							{project.subtitle}
						</p>
					)}
				</div>

				<span className="project-item-badge">{project.status}</span>
			</header>

			<section className="project-item-body">
				{project.summary && (
					<p className="project-item-summary">{project.summary}</p>
				)}

				<p className="project-item-description">
					{project.description || "Sin descripción disponible."}
				</p>

				<p className="project-item-slug">
					<strong>Slug:</strong> {project.slug}
				</p>

				<div className="project-item-info">
					<p>
						<strong>Repositorio:</strong>{" "}
						{project.github ? "Sí" : "No"}
					</p>

					<p>
						<strong>Publicado:</strong>{" "}
						<span
							className={
								project.published
									? "project-item-yes"
									: "project-item-no"
							}
						>
							{project.published ? "Publicado" : "Borrador"}
						</span>
					</p>

					<p>
						<strong>Destacado:</strong>{" "}
						{project.featured ? "Sí" : "No"}
					</p>

					<p>
						<strong>Orden:</strong> {project.displayOrder}
					</p>
				</div>
			</section>

			<footer className="project-item-footer">
				{project.technologies?.length > 0 && (
					<section className="project-item-technologies">
						<h3>Tecnologías utilizadas</h3>

						<div className="technology-list">
							{project.technologies.map((technology, index) => {
								const name = technology.name?.trim();

								const iconName =
									technology.icon ||
									(name
										? `devicon:${name.toLowerCase().replace(/[^a-z0-9]/g, "")}`
										: null);

								return (
									<div
										className="technology-item"
										key={`${name}-${index}`}
										title={name}
										aria-label={name}
									>
										{iconName && (
											<Icon
												icon={iconName}
												width="36"
												height="36"
												aria-hidden="true"
											/>
										)}

										<span className="technology-name">
											{name}
										</span>
									</div>
								);
							})}
						</div>
					</section>
				)}

				{languages.length > 0 && (
					<section className="project-item-languages">
						<h3>Lenguajes detectados por GitHub</h3>

						<div className="github-language-list">
							{languages.map((language) => (
								<div
									className="github-language-item"
									key={language.name}
								>
									<div className="github-language-header">
										<span>{language.name}</span>
										<strong>
											{Number(
												language.percentage,
											).toFixed(2)}
											%
										</strong>
									</div>

									<div className="github-language-bar">
										<div
											className="github-language-progress"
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

				<div className="project-item-footer-info">
					<span className="project-item-complexity">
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

				<div className="project-item-actions">
					<button
						type="button"
						className="btn-edit"
						onClick={() => onEdit(project)}
					>
						Editar
					</button>

					<button type="button" className="btn-delete">
						Eliminar
					</button>
				</div>
			</footer>
		</article>
	);
}

export default ProjectItem;
