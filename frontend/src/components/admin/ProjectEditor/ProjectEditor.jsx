import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProject, updateProject } from "../../../api/projectService";
import TechnologyIconSelector from "./TechnologyIconSelector";
import PageBreadcrumb from "../../common/PageBreadcrumb/PageBreadcrumb";
import "./ProjectEditor.css";

function ProjectEditor() {
	const { id } = useParams();
	const navigate = useNavigate();

	const [project, setProject] = useState(null);
	const [originalData, setOriginalData] = useState(null);
	const [formData, setFormData] = useState({
		title: "",
		subtitle: "",
		slug: "",
		summary: "",
		description: "",
		status: "",
		showInPortafolio: false,
		published: false,
		featured: false,
		complexity: "Intermediate",
		displayOrder: 0,
		technologies: [],
		media: {
			coverImage: {
				title: "",
				url: "",
				description: "",
			},
			diagrams: [],
			gallery: [],
			videos: [],
		},
		architecture: {
			pattern: "",
			description: "",
			highlights: [],
		},
	});

	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		const loadProject = async () => {
			try {
				setLoading(true);
				setError("");

				const data = await getProject(id);

				if (!data) {
					setError("No se encontró el proyecto.");
					return;
				}

				const initialData = {
					title: data.title || "",
					subtitle: data.subtitle || "",
					slug: data.slug || "",
					summary: data.summary || "",
					description: data.description || "",
					status: data.status || "",
					showInPortafolio: Boolean(data.showInPortafolio),
					published: Boolean(data.published),
					featured: Boolean(data.featured),
					complexity: data.complexity || "Intermediate",
					displayOrder: data.displayOrder ?? 0,
					technologies: (data.technologies || []).map(
						(technology) => ({
							...technology,
							icon: technology.icon || "",
						}),
					),
					media: {
						coverImage: {
							title: data.media?.coverImage?.title || "",
							url: data.media?.coverImage?.url || "",
							description:
								data.media?.coverImage?.description || "",
						},
						diagrams: [...(data.media?.diagrams || [])],
						gallery: [...(data.media?.gallery || [])],
						videos: (data.media?.videos || []).map((video) => ({
							...video,
							duration: video.duration ?? "",
						})),
					},
					architecture: {
						pattern: data.architecture?.pattern || "",
						description: data.architecture?.description || "",
						highlights: [...(data.architecture?.highlights || [])],
					},
				};

				setProject(data);
				setFormData(initialData);
				setOriginalData(initialData);
			} catch (error) {
				console.error(error);
				setError("No se pudo cargar el proyecto.");
			} finally {
				setLoading(false);
			}
		};

		loadProject();
	}, [id]);

	const hasChanges =
		originalData &&
		JSON.stringify(formData) !== JSON.stringify(originalData);

	const handleChange = (event) => {
		const { name, value, type, checked } = event.target;

		setFormData((current) => ({
			...current,
			[name]:
				type === "checkbox"
					? checked
					: type === "number"
						? Number(value)
						: name === "published"
							? value === "true"
							: value,
		}));
	};

	const handleTechnologyChange = (index, event) => {
		const { name, value, type } = event.target;

		setFormData((current) => ({
			...current,
			technologies: current.technologies.map((technology, i) =>
				i === index
					? {
							...technology,
							[name]: type === "number" ? Number(value) : value,
							...(name === "name" ? { icon: "" } : {}),
						}
					: technology,
			),
		}));
	};

	const handleAddTechnology = () => {
		setFormData((current) => ({
			...current,
			technologies: [
				...current.technologies,
				{
					name: "",
					icon: "",
					category: "",
					level: "",
					displayOrder: current.technologies.length,
				},
			],
		}));
	};

	const handleRemoveTechnology = (index) => {
		setFormData((current) => ({
			...current,
			technologies: current.technologies.filter((_, i) => i !== index),
		}));
	};

	// Actualizar imagen de portada
	const handleCoverImageChange = (event) => {
		const { value } = event.target;

		setFormData((current) => ({
			...current,
			media: {
				...current.media,
				coverImage: {
					...current.media.coverImage,
					url: value,
				},
			},
		}));
	};

	// Actualizar un campo de un elemento multimedia
	const handleMediaItemChange = (collection, index, event) => {
		const { name, value } = event.target;

		setFormData((current) => ({
			...current,
			media: {
				...current.media,
				[collection]: current.media[collection].map((item, i) =>
					i === index
						? {
								...item,
								[name]:
									name === "duration" ? Number(value) : value,
							}
						: item,
				),
			},
		}));
	};

	// Añadir un diagrama o imagen de galería
	const handleAddMediaItem = (collection) => {
		setFormData((current) => ({
			...current,
			media: {
				...current.media,
				[collection]: [
					...current.media[collection],
					{
						title: "",
						url: "",
						description: "",
					},
				],
			},
		}));
	};

	// Eliminar un diagrama o imagen
	const handleRemoveMediaItem = (collection, index) => {
		setFormData((current) => ({
			...current,
			media: {
				...current.media,
				[collection]: current.media[collection].filter(
					(_, i) => i !== index,
				),
			},
		}));
	};

	// Añadir un vídeo
	const handleAddVideo = () => {
		setFormData((current) => ({
			...current,
			media: {
				...current.media,
				videos: [
					...current.media.videos,
					{
						title: "",
						url: "",
						description: "",
						duration: 0,
					},
				],
			},
		}));
	};

	// Eliminar un vídeo
	const handleRemoveVideo = (index) => {
		setFormData((current) => ({
			...current,
			media: {
				...current.media,
				videos: current.media.videos.filter((_, i) => i !== index),
			},
		}));
	};

	const handleBack = () => {
		if (hasChanges) {
			const confirmed = window.confirm(
				"Hay cambios sin guardar. ¿Quieres salir sin guardar?",
			);

			if (!confirmed) {
				return;
			}
		}

		navigate("/admin/projects");
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		if (!hasChanges || saving) {
			return;
		}

		try {
			setSaving(true);
			setError("");

			const coverImageUrl = formData.media.coverImage.url.trim();

			const projectData = {
				...formData,
				media: {
					...formData.media,
					coverImage: coverImageUrl
						? {
								...formData.media.coverImage,
								title:
									formData.media.coverImage.title.trim() ||
									"Imagen principal de arquitectura",
								url: coverImageUrl,
							}
						: null,
				},
			};

			await updateProject(id, projectData);

			setOriginalData(formData);
			setProject((current) => ({
				...current,
				...formData,
			}));

			navigate("/admin/projects");
		} catch (error) {
			console.error("Error al actualizar el proyecto:", error);
			setError(
				error.response?.data?.error ||
					error.response?.data?.message ||
					"No se pudieron guardar los cambios.",
			);
		} finally {
			setSaving(false);
		}
	};

	if (loading) {
		return (
			<section className="project-editor">
				<p>Cargando proyecto...</p>
			</section>
		);
	}

	if (error && !project) {
		return (
			<section className="project-editor">
				<button
					type="button"
					onClick={() => navigate("/admin/projects")}
				>
					← Volver a proyectos
				</button>

				<p>{error}</p>
			</section>
		);
	}

	return (
		<>
			<div className="project-editor-breadcrumb">
				<PageBreadcrumb
					items={["Portfolio", "Admin", "Editar proyecto"]}
				/>
			</div>
			<section className="project-editor">
				<div className="project-editor-header">
					<button
						type="button"
						onClick={handleBack}
						className="back-button"
					>
						← Volver a proyectos
					</button>

					<h2>Editar Proyecto</h2>
				</div>

				{error && <p className="project-editor-error">{error}</p>}

				<form onSubmit={handleSubmit}>
					<div className="form-group">
						<label htmlFor="title">Título</label>

						<input
							id="title"
							name="title"
							type="text"
							value={formData.title}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label htmlFor="subtitle">Subtítulo</label>

						<input
							id="subtitle"
							name="subtitle"
							type="text"
							maxLength={200}
							value={formData.subtitle}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group full-width">
						<label htmlFor="summary">Resumen</label>

						<textarea
							id="summary"
							name="summary"
							maxLength={500}
							value={formData.summary}
							onChange={handleChange}
							rows="3"
						/>
					</div>

					<div className="form-group">
						<label htmlFor="slug">Slug</label>

						<input
							id="slug"
							name="slug"
							type="text"
							value={formData.slug}
							onChange={handleChange}
						/>
					</div>

					{project?.githubRepository?.htmlUrl && (
						<div className="form-group">
							<label htmlFor="repositoryUrl">
								Repositorio GitHub
							</label>

							<input
								id="repositoryUrl"
								type="url"
								value={project.githubRepository.htmlUrl}
								readOnly
							/>
						</div>
					)}

					<div className="form-group full-width">
						<label htmlFor="description">Descripción</label>

						<textarea
							id="description"
							name="description"
							value={formData.description}
							onChange={handleChange}
							rows="5"
						/>
					</div>

					{/* DESCRIPCIÓN DE LA ARQUITECTURA */}
					<div className="form-group full-width">
						<label htmlFor="architectureDescription">
							Descripción de la arquitectura
						</label>

						<textarea
							id="architectureDescription"
							value={formData.architecture.description}
							onChange={(event) =>
								setFormData((current) => ({
									...current,
									architecture: {
										...current.architecture,
										description: event.target.value,
									},
								}))
							}
							placeholder="Describe la arquitectura, sus capas, componentes y funcionamiento..."
							rows={5}
						/>
					</div>

					{/* RECURSOS MULTIMEDIA */}
					<div className="form-group full-width media-editor-section">
						<h3>Recursos multimedia del proyecto</h3>

						{/* IMAGEN DE PORTADA */}
						<div className="form-group full-width">
							<h4>Imagen principal de arquitectura</h4>

							<label htmlFor="coverImage">
								URL de la imagen de portada
							</label>

							<input
								id="coverImage"
								type="url"
								placeholder="https://..."
								value={formData.media.coverImage.url}
								onChange={handleCoverImageChange}
							/>

							{formData.media.coverImage.url && (
								<img
									src={formData.media.coverImage.url}
									alt={
										formData.media.coverImage.description ||
										formData.media.coverImage.title ||
										"Portada de la arquitectura"
									}
								/>
							)}
						</div>

						{/* DIAGRAMAS */}
						<div className="form-group full-width">
							<h4>Diagramas arquitectónicos</h4>

							{formData.media.diagrams.map((item, index) => (
								<div className="media-item" key={index}>
									<label>Título del diagrama</label>

									<input
										type="text"
										name="title"
										placeholder="Ej. Arquitectura de tres capas"
										value={item.title || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"diagrams",
												index,
												event,
											)
										}
									/>

									<label>URL de la imagen</label>

									<input
										type="url"
										name="url"
										placeholder="https://..."
										value={item.url || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"diagrams",
												index,
												event,
											)
										}
									/>

									<label>Descripción</label>

									<textarea
										name="description"
										placeholder="Descripción del diagrama..."
										value={item.description || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"diagrams",
												index,
												event,
											)
										}
									/>

									{item.url && (
										<div className="media-preview">
											<img
												src={item.url}
												alt={item.title || "Diagrama"}
											/>
										</div>
									)}

									<button
										type="button"
										onClick={() =>
											handleRemoveMediaItem(
												"diagrams",
												index,
											)
										}
									>
										Eliminar diagrama
									</button>
								</div>
							))}

							<button
								type="button"
								onClick={() => handleAddMediaItem("diagrams")}
							>
								+ Añadir diagrama
							</button>
						</div>

						{/* GALERÍA */}
						<div className="form-group full-width">
							<h4>Galería de infraestructura</h4>

							{formData.media.gallery.map((item, index) => (
								<div className="media-item" key={index}>
									<label>Título de la imagen</label>

									<input
										type="text"
										name="title"
										placeholder="Ej. Despliegue de contenedores"
										value={item.title || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"gallery",
												index,
												event,
											)
										}
									/>

									<label>URL de la imagen</label>

									<input
										type="url"
										name="url"
										placeholder="https://..."
										value={item.url || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"gallery",
												index,
												event,
											)
										}
									/>

									<label>Descripción</label>

									<textarea
										name="description"
										placeholder="Descripción de la captura..."
										value={item.description || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"gallery",
												index,
												event,
											)
										}
									/>

									{item.url && (
										<div className="media-preview">
											<img
												src={item.url}
												alt={
													item.title ||
													"Imagen de galería"
												}
											/>
										</div>
									)}

									<button
										type="button"
										onClick={() =>
											handleRemoveMediaItem(
												"gallery",
												index,
											)
										}
									>
										Eliminar imagen
									</button>
								</div>
							))}

							<button
								type="button"
								onClick={() => handleAddMediaItem("gallery")}
							>
								+ Añadir imagen a la galería
							</button>
						</div>

						{/* VÍDEOS */}
						<div className="form-group full-width">
							<h4>Vídeos y demostraciones</h4>

							{formData.media.videos.map((video, index) => (
								<div className="media-item" key={index}>
									<label>Título del vídeo</label>

									<input
										type="text"
										name="title"
										placeholder="Ej. Demostración del despliegue"
										value={video.title || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"videos",
												index,
												event,
											)
										}
									/>

									<label>URL del vídeo</label>

									<input
										type="url"
										name="url"
										placeholder="https://..."
										value={video.url || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"videos",
												index,
												event,
											)
										}
									/>

									<label>Descripción</label>

									<textarea
										name="description"
										placeholder="Descripción de la demostración..."
										value={video.description || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"videos",
												index,
												event,
											)
										}
									/>

									<label>Duración</label>

									<input
										type="text"
										name="duration"
										placeholder="Ej. 05:30"
										value={video.duration || ""}
										onChange={(event) =>
											handleMediaItemChange(
												"videos",
												index,
												event,
											)
										}
									/>

									<button
										type="button"
										onClick={() => handleRemoveVideo(index)}
									>
										Eliminar vídeo
									</button>
								</div>
							))}

							<button type="button" onClick={handleAddVideo}>
								+ Añadir vídeo
							</button>
						</div>
					</div>

					<div className="form-group">
						<label htmlFor="status">Estado</label>

						<select
							id="status"
							name="status"
							value={formData.status}
							onChange={handleChange}
						>
							<option value="In Progress">In Progress</option>

							<option value="Completed">Completed</option>

							<option value="Maintenance">Maintenance</option>

							<option value="Archived">Archived</option>
						</select>
					</div>

					<div className="form-group">
						<label htmlFor="published">Publicado</label>

						<select
							id="published"
							name="published"
							value={String(formData.published)}
							onChange={handleChange}
						>
							<option value="false">Borrador</option>
							<option value="true">Publicado</option>
						</select>
					</div>

					<div className="form-group">
						<label htmlFor="complexity">Dificultad</label>

						<select
							id="complexity"
							name="complexity"
							value={formData.complexity}
							onChange={handleChange}
						>
							<option value="Beginner">Beginner</option>
							<option value="Intermediate">Intermediate</option>
							<option value="Advanced">Advanced</option>
						</select>
					</div>

					<div className="form-group">
						<label htmlFor="displayOrder">Orden</label>

						<input
							id="displayOrder"
							name="displayOrder"
							type="number"
							value={formData.displayOrder}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>Opciones</label>

						<label>
							<input
								type="checkbox"
								name="showInPortafolio"
								checked={formData.showInPortafolio}
								onChange={handleChange}
							/>
							Mostrar en el portafolio
						</label>

						<label>
							<input
								type="checkbox"
								name="featured"
								checked={formData.featured}
								onChange={handleChange}
							/>
							Destacado
						</label>
					</div>

					{/* LENGUAJES DETECTADOS POR GITHUB */}
					{project?.githubRepository?.technical?.languages?.length >
						0 && (
						<div className="form-group github-languages-section full-width">
							<label>Lenguajes detectados por GitHub</label>

							<div className="github-language-list">
								{project.githubRepository.technical.languages.map(
									(language) => (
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
									),
								)}
							</div>

							<small>
								Información obtenida automáticamente de GitHub.
								Se actualiza durante la sincronización.
							</small>
						</div>
					)}

					<div className="form-group">
						<label>Tecnologías</label>

						{formData.technologies.map((technology, index) => (
							<div className="technology-item" key={index}>
								<input
									type="text"
									name="name"
									placeholder="Nombre (Docker, Microsoft Azure...)"
									value={technology.name || ""}
									onChange={(event) =>
										handleTechnologyChange(index, event)
									}
								/>

								<TechnologyIconSelector
									technology={technology}
									onChange={(icon) =>
										handleTechnologyChange(index, {
											target: {
												name: "icon",
												value: icon,
												type: "text",
											},
										})
									}
								/>

								<input
									type="text"
									name="category"
									placeholder="Categoría"
									value={technology.category || ""}
									onChange={(event) =>
										handleTechnologyChange(index, event)
									}
								/>

								<input
									type="text"
									name="level"
									placeholder="Nivel"
									value={technology.level || ""}
									onChange={(event) =>
										handleTechnologyChange(index, event)
									}
								/>

								<input
									type="number"
									name="displayOrder"
									placeholder="Orden"
									value={technology.displayOrder}
									onChange={(event) =>
										handleTechnologyChange(index, event)
									}
								/>

								<button
									type="button"
									onClick={() =>
										handleRemoveTechnology(index)
									}
								>
									Eliminar
								</button>
							</div>
						))}

						<button type="button" onClick={handleAddTechnology}>
							+ Añadir tecnología
						</button>
					</div>

					<div className="project-editor-actions full-width">
						<button type="button" onClick={handleBack}>
							Cancelar
						</button>

						<button type="submit" disabled={!hasChanges || saving}>
							{saving ? "Guardando..." : "Guardar cambios"}
						</button>
					</div>
				</form>
			</section>
		</>
	);
}

export default ProjectEditor;
