import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Icon } from "@iconify/react";
import { getProjectBySlug } from "../../../api/projectService";
import PageBreadcrumb from "../../../components/common/PageBreadcrumb/PageBreadcrumb";
import "./ProjectDetails.css";

const getMediaType = (url = "") => {
	const cleanUrl = url.split(/[?#]/)[0].toLowerCase();

	if (cleanUrl.endsWith(".gif")) return "gif";
	if (cleanUrl.endsWith(".mp4")) return "video";

	return "image";
};

function ProjectDetails() {
	const { slug } = useParams();

	const [project, setProject] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);
	const [isVideoLocked, setIsVideoLocked] = useState(false);

	useEffect(() => {
		let cancelled = false;

		const loadProject = async () => {
			try {
				setLoading(true);
				setError("");
				setProject(null);
				setActiveIndex(0);
				setIsVideoLocked(false);

				const data = await getProjectBySlug(slug);

				if (!cancelled) {
					setProject(data);
				}
			} catch (err) {
				if (!cancelled) {
					setError(
						err.response?.status === 404
							? "Proyecto no encontrado."
							: "No se pudo cargar la información del proyecto.",
					);
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		};

		loadProject();

		return () => {
			cancelled = true;
		};
	}, [slug]);

	const mediaSlides = useMemo(() => {
		if (!project) return [];

		const media = project.media || [];
		const slides = [];

		// Imagen principal
		if (media.coverImage?.url) {
			slides.push({
				id: "cover",
				type: "image",
				title: media.coverImage.title || "Arquitectura principal",
				description: media.coverImage.description || "",
				url: media.coverImage.url,
			});
		}

		// Diagramas arquitectónicos
		(media.diagrams || []).forEach((item, index) => {
			if (!item.url) return;

			slides.push({
				id: item._id || `diagram-${index}`,
				type: "image",
				title: item.title || "Diagrama arquitectónico",
				description: item.description || "",
				url: item.url,
			});
		});

		// GIF y vídeos
		(media.videos || []).forEach((item, index) => {
			if (!item.url) return;

			slides.push({
				id: item._id || `video-${index}`,
				type: getMediaType(item.url),
				title: item.title || "Demostración del proyecto",
				description: item.description || "",
				duration: item.duration,
				url: item.url,
			});
		});

		// Galería de infraestructura
		(media.gallery || []).forEach((item, index) => {
			if (!item.url) return;

			slides.push({
				id: item._id || `gallery-${index}`,
				type: "image",
				title: item.title || "Imagen del proyecto",
				description: item.description || "",
				url: item.url,
			});
		});

		return slides;
	}, [project]);

	// Rotación automática cada 15 segundos
	useEffect(() => {
		if (mediaSlides.length <= 1 || isVideoLocked) {
			return;
		}

		const interval = window.setInterval(() => {
			if (document.visibilityState === "visible") {
				setActiveIndex((current) => (current + 1) % mediaSlides.length);
			}
		}, 5000);

		return () => window.clearInterval(interval);
	}, [mediaSlides.length, isVideoLocked]);

	const goToSlide = (index) => {
		setActiveIndex(index);
		setIsVideoLocked(false);
	};

	const goToPrevious = () => {
		setActiveIndex(
			(current) =>
				(current - 1 + mediaSlides.length) % mediaSlides.length,
		);
		setIsVideoLocked(false);
	};

	const goToNext = () => {
		setActiveIndex((current) => (current + 1) % mediaSlides.length);
		setIsVideoLocked(false);
	};

	if (loading) {
		return (
			<main className="project-details-page">
				<p className="project-details-message">
					Cargando información del proyecto...
				</p>
			</main>
		);
	}

	if (error || !project) {
		return (
			<main className="project-details-page">
				<div className="project-details-message">
					<p>{error || "Proyecto no encontrado."}</p>

					<Link to="/projects" className="project-details-back">
						<Icon icon="mdi:arrow-left" />
						Volver a proyectos
					</Link>
				</div>
			</main>
		);
	}

	const architecture = project.architecture || {};
	const technologies = project.technologies || [];
	const highlights = architecture.highlights || [];

	const currentSlide = mediaSlides[activeIndex];

	return (
		<main className="project-details-page">
			<div className="project-details-container">
				<Link to="/projects" className="project-details-back">
					<Icon icon="mdi:arrow-left" />
					Volver a proyectos
				</Link>

				<header className="project-details-header">
					<div>
						<PageBreadcrumb items={["Portafolio", "Details"]} />

						<h1>{project.title}</h1>

						{project.subtitle && (
							<p className="project-details-subtitle">
								{project.subtitle}
							</p>
						)}
					</div>
				</header>

				{/* CARRUSEL MULTIMEDIA */}
				{mediaSlides.length > 0 && (
					<section className="project-details-carousel">
						<div className="project-details-carousel-header">
							<h2>Contenido multimedia del proyecto</h2>

							<span>
								{activeIndex + 1} / {mediaSlides.length}
							</span>
						</div>

						<div className="project-details-carousel-stage">
							{currentSlide.type === "video" ? (
								<video
									key={currentSlide.id}
									className="project-details-carousel-media"
									controls
									preload="metadata"
									playsInline
									onPlay={() => setIsVideoLocked(true)}
									onPause={() => setIsVideoLocked(true)}
									onEnded={() => setIsVideoLocked(false)}
									onError={() => setIsVideoLocked(false)}
								>
									<source
										src={currentSlide.url}
										type="video/mp4"
									/>
									Tu navegador no puede reproducir este vídeo.
								</video>
							) : (
								<img
									key={currentSlide.id}
									className="project-details-carousel-media"
									src={currentSlide.url}
									alt={currentSlide.title}
								/>
							)}

							{mediaSlides.length > 1 && (
								<>
									<button
										type="button"
										className="project-details-carousel-arrow previous"
										onClick={goToPrevious}
										aria-label="Contenido anterior"
									>
										<Icon icon="mdi:chevron-left" />
									</button>

									<button
										type="button"
										className="project-details-carousel-arrow next"
										onClick={goToNext}
										aria-label="Contenido siguiente"
									>
										<Icon icon="mdi:chevron-right" />
									</button>
								</>
							)}
						</div>

						<div className="project-details-carousel-info">
							<div>
								<span className="project-details-carousel-type">
									{currentSlide.type === "video"
										? "Vídeo MP4"
										: currentSlide.type === "gif"
											? "GIF animado"
											: "Imagen"}
								</span>

								<h3>{currentSlide.title}</h3>
							</div>

							{isVideoLocked && (
								<span className="project-details-carousel-paused">
									<Icon icon="mdi:pause-circle-outline" />
									Rotación pausada
								</span>
							)}
						</div>

						{mediaSlides.length > 1 && (
							<div className="project-details-carousel-indicators">
								{mediaSlides.map((slide, index) => (
									<button
										type="button"
										key={slide.id}
										className={
											index === activeIndex
												? "active"
												: ""
										}
										onClick={() => goToSlide(index)}
										aria-label={`Mostrar contenido ${index + 1}: ${slide.title}`}
										aria-current={
											index === activeIndex
												? "true"
												: undefined
										}
									/>
								))}
							</div>
						)}
					</section>
				)}

				{/* ASPECTOS DESTACADOS */}
				{highlights.length > 0 && (
					<section className="project-details-section">
						<h2>Aspectos destacados</h2>

						<ul className="project-details-highlights">
							{highlights.map((item, index) => (
								<li key={`${item}-${index}`}>
									<Icon icon="mdi:check-circle-outline" />
									<span>{item}</span>
								</li>
							))}
						</ul>
					</section>
				)}

				{/* ARQUITECTURA DE LA SOLUCIÓN */}
				{(architecture.pattern ||
					architecture.description ||
					highlights.length > 0) && (
					<section className="project-details-section">
						<h2>Arquitectura de la solución</h2>

						{architecture.pattern && (
							<div className="project-details-pattern">
								<strong>Patrón arquitectónico:</strong>
								<span>{architecture.pattern}</span>
							</div>
						)}

						{architecture.description && (
							<div className="project-details-architecture-description">
								{architecture.description
									.split("\n")
									.map((paragraph, index) => (
										<p key={index}>
											{paragraph
												.split(/(\*\*.*?\*\*)/g)
												.map((part, partIndex) =>
													part.startsWith("**") &&
													part.endsWith("**") ? (
														<strong key={partIndex}>
															{part.slice(2, -2)}
														</strong>
													) : (
														part
													),
												)}
										</p>
									))}
							</div>
						)}

						{highlights.length > 0 && (
							<div className="project-details-architecture-highlights">
								<h3>Características arquitectónicas</h3>

								<ul className="project-details-highlights">
									{highlights.map((item, index) => (
										<li key={`${item}-${index}`}>
											<Icon icon="mdi:check-circle-outline" />
											<span>{item}</span>
										</li>
									))}
								</ul>
							</div>
						)}
					</section>
				)}

				{/* TECNOLOGÍAS */}
				{technologies.length > 0 && (
					<section className="project-details-section">
						<h2>Tecnologías utilizadas</h2>

						<div className="project-details-technologies">
							{technologies.map((technology, index) => {
								const name = technology.name?.trim();

								const iconName =
									technology.icon ||
									(name
										? `devicon:${name.toLowerCase().replace(/[^a-z0-9]/g, "")}`
										: null);

								return (
									<div
										className="project-details-technology"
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

				{/* REPOSITORIO */}
				{project.githubRepository?.htmlUrl && (
					<div className="project-details-github">
						<a
							href={project.githubRepository.htmlUrl}
							target="_blank"
							rel="noopener noreferrer"
						>
							<Icon icon="mdi:github" width="22" height="22" />
							Consultar repositorio en GitHub
						</a>
					</div>
				)}
			</div>
		</main>
	);
}

export default ProjectDetails;
