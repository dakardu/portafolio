import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

let deviconCatalogPromise;

const normalizeTechnologyName = (name) =>
	name.toLowerCase().replace(/[^a-z0-9]/g, "");

const loadDeviconCatalog = () => {
	if (!deviconCatalogPromise) {
		deviconCatalogPromise = fetch(
			"https://api.iconify.design/collection?prefix=devicon",
		)
			.then((response) => {
				if (!response.ok) {
					throw new Error(
						"No se pudo consultar el catálogo Devicon.",
					);
				}

				return response.json();
			})
			.then((data) => {
				const icons = [
					...(data.uncategorized || []),
					...Object.values(data.categories || {}).flat(),
					...(data.hidden || []),
				];

				const catalog = new Map(
					icons.map((icon) => [normalizeTechnologyName(icon), icon]),
				);

				Object.keys(data.aliases || {}).forEach((alias) => {
					catalog.set(normalizeTechnologyName(alias), alias);
				});

				return catalog;
			})
			.catch((error) => {
				deviconCatalogPromise = null;
				throw error;
			});
	}

	return deviconCatalogPromise;
};

function TechnologyIconSelector({ technology, onChange }) {
	const [pickerOpen, setPickerOpen] = useState(false);
	const [search, setSearch] = useState("");

	const [searchData, setSearchData] = useState({
		query: "",
		icons: [],
		loading: false,
		error: "",
	});

	const [deviconCheck, setDeviconCheck] = useState({
		name: "",
		icon: "",
		error: "",
	});

	const name = technology.name?.trim() || "";

	const checkingDevicon = Boolean(name) && deviconCheck.name !== name;

	const deviconId =
		deviconCheck.name === name && deviconCheck.icon
			? `devicon:${deviconCheck.icon}`
			: "";

	const deviconExists = Boolean(deviconId);

	// Consultar el catálogo Devicon y reutilizarlo durante la sesión.
	useEffect(() => {
		if (!name) return;

		let active = true;

		loadDeviconCatalog()
			.then((catalog) => {
				const icon = catalog.get(normalizeTechnologyName(name)) || "";

				if (active) {
					setDeviconCheck({
						name,
						icon,
						error: "",
					});
				}
			})
			.catch((error) => {
				if (active) {
					setDeviconCheck({
						name,
						icon: "",
						error: error.message,
					});
				}
			});

		return () => {
			active = false;
		};
	}, [name]);

	// Buscar iconos en Iconify.
	useEffect(() => {
		const query = search.trim();

		if (!pickerOpen || query.length < 2) return;

		const controller = new AbortController();

		const timeout = setTimeout(async () => {
			setSearchData({
				query,
				icons: [],
				loading: true,
				error: "",
			});

			try {
				const response = await fetch(
					`https://api.iconify.design/search?query=${encodeURIComponent(query)}&limit=60`,
					{ signal: controller.signal },
				);

				if (!response.ok) {
					throw new Error("No se pudieron buscar los iconos.");
				}

				const data = await response.json();

				if (!controller.signal.aborted) {
					setSearchData({
						query,
						icons: data.icons || [],
						loading: false,
						error: "",
					});
				}
			} catch (error) {
				if (error.name !== "AbortError") {
					setSearchData({
						query,
						icons: [],
						loading: false,
						error: error.message,
					});
				}
			}
		}, 350);

		return () => {
			clearTimeout(timeout);
			controller.abort();
		};
	}, [pickerOpen, search]);

	// Devicon siempre tiene prioridad sobre el icono manual.
	const selectedIcon = deviconExists ? deviconId : technology.icon || "";

	const currentSearch =
		searchData.query === search.trim() ? searchData : null;

	const selectIcon = (iconName) => {
		onChange(iconName);
		setPickerOpen(false);
		setSearch("");
		setSearchData({
			query: "",
			icons: [],
			loading: false,
			error: "",
		});
	};

	if (checkingDevicon) {
		return <p className="icon-status">Consultando catálogo Devicon...</p>;
	}

	return (
		<div className="technology-icon-selector">
			{selectedIcon && (
				<div className="technology-icon-preview">
					<Icon icon={selectedIcon} width="32" height="32" />
					<span>{selectedIcon}</span>
				</div>
			)}

			{deviconCheck.name === name && deviconCheck.error && (
				<p className="icon-picker-error">{deviconCheck.error}</p>
			)}

			{!deviconExists && (
				<>
					<button
						type="button"
						className="icon-picker-button"
						onClick={() => setPickerOpen(true)}
					>
						{technology.icon
							? "Cambiar icono"
							: "Seleccionar icono"}
					</button>

					{pickerOpen && (
						<div className="icon-picker-overlay">
							<div
								className="icon-picker-modal"
								role="dialog"
								aria-modal="true"
								aria-label="Seleccionar icono"
							>
								<div className="icon-picker-header">
									<h3>Seleccionar icono</h3>

									<button
										type="button"
										onClick={() => setPickerOpen(false)}
									>
										Cerrar
									</button>
								</div>

								<input
									type="search"
									value={search}
									onChange={(event) =>
										setSearch(event.target.value)
									}
									placeholder="Buscar Azure, AWS, OCI..."
									autoFocus
								/>

								{search.trim().length >= 2 && (
									<>
										{currentSearch?.loading && (
											<p>Buscando iconos...</p>
										)}

										{currentSearch?.error && (
											<p className="icon-picker-error">
												{currentSearch.error}
											</p>
										)}

										{currentSearch &&
											!currentSearch.loading &&
											!currentSearch.error &&
											currentSearch.icons.length ===
												0 && (
												<p>No se encontraron iconos.</p>
											)}

										<div className="icon-picker-results">
											{currentSearch?.icons.map(
												(iconName) => (
													<button
														type="button"
														className="icon-picker-result"
														key={iconName}
														onClick={() =>
															selectIcon(iconName)
														}
														title={iconName}
													>
														<Icon
															icon={iconName}
															width="32"
															height="32"
														/>
														<span>{iconName}</span>
													</button>
												),
											)}
										</div>
									</>
								)}
							</div>
						</div>
					)}
				</>
			)}
		</div>
	);
}

export default TechnologyIconSelector;
