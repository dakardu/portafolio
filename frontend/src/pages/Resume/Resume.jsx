import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import PageBreadcrumb from "../../components/common/PageBreadcrumb/PageBreadcrumb";
import "./resume.css";

// Configuración del Web Worker de PDF.js para Vite
pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

function Resume() {
	const [language, setLanguage] = useState("es");
	const [numPages, setNumPages] = useState(null);
	const [pdfWidth, setPdfWidth] = useState(0);
	const [pdfError, setPdfError] = useState(false);

	const pdfContainerRef = useRef(null);

	useEffect(() => {
		document.title = "Resume | dagoberto.dev";
	}, []);

	// Calcular el ancho disponible para el documento PDF
	useEffect(() => {
		const container = pdfContainerRef.current;

		if (!container) return;

		const updateWidth = () => {
			const width = container.clientWidth - 32;
			setPdfWidth(Math.max(0, Math.floor(width)));
		};

		updateWidth();

		const observer = new ResizeObserver(updateWidth);
		observer.observe(container);

		return () => observer.disconnect();
	}, []);

	const cvUrl = language === "es" ? "/resume/CV_ES.pdf" : "/resume/CV_EN.pdf";

	const fileName =
		language === "es"
			? "Dagoberto_Duran_CV.pdf"
			: "Dagoberto_Duran_CV_English.pdf";

	const handleLanguageChange = (newLanguage) => {
		setLanguage(newLanguage);
		setNumPages(null);
		setPdfError(false);
	};

	const handleDocumentLoad = ({ numPages }) => {
		setNumPages(numPages);
		setPdfError(false);
	};

	const handleDocumentError = (error) => {
		console.error("Error cargando el PDF:", error);
		setPdfError(true);
	};

	return (
		<section className="resume-page">
			<PageBreadcrumb items={["Portfolio", "Resume"]} />

			<div className="resume-header">
				<span className="resume-eyebrow">CURRICULUM VITAE</span>

				<h1>Mi Resume</h1>

				<p>
					Experiencia profesional, formación y competencias técnicas
					orientadas a la administración de sistemas, Cloud y DevOps.
				</p>
			</div>

			{/* LANGUAGE SELECTOR */}
			<div className="resume-language">
				<span>Seleccionar idioma:</span>

				<button
					className={language === "es" ? "active" : ""}
					onClick={() => handleLanguageChange("es")}
				>
					🇪🇸 Español
				</button>

				<button
					className={language === "en" ? "active" : ""}
					onClick={() => handleLanguageChange("en")}
				>
					🇬🇧 English
				</button>
			</div>

			{/* CV INFORMATION */}
			<div className="resume-card">
				<div className="resume-card-info">
					<div className="resume-file-icon">PDF</div>

					<div>
						<h2>Dagoberto Durán Montoya</h2>

						<p>System Administrator | Cloud & DevOps</p>

						<span className="resume-file-detail">
							{language === "es"
								? "Currículum profesional · Español · PDF"
								: "Professional Resume · English · PDF"}
						</span>
					</div>
				</div>

				<div className="resume-actions">
					<a
						href={cvUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="resume-btn resume-btn-outline"
					>
						{language === "es"
							? "Visualizar CV ↗"
							: "View Resume ↗"}
					</a>

					<a
						href={cvUrl}
						download={fileName}
						className="resume-btn resume-btn-primary"
					>
						{language === "es" ? "↓ Descargar CV" : "↓ Download CV"}
					</a>
				</div>
			</div>

			{/* PDF PREVIEW - REACT PDF */}
			<div className="resume-preview">
				<div className="resume-preview-header">
					<h2>
						{language === "es"
							? "Vista previa del documento"
							: "Document Preview"}
					</h2>

					<span>
						{language === "es" ? "ESPAÑOL" : "ENGLISH"} · PDF
					</span>
				</div>

				<div ref={pdfContainerRef} className="resume-pdf-container">
					{pdfError ? (
						<div className="resume-pdf-message">
							<p>
								{language === "es"
									? "No se ha podido cargar el documento PDF."
									: "The PDF document could not be loaded."}
							</p>

							<a
								href={cvUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								{language === "es"
									? "Abrir documento"
									: "Open document"}
							</a>
						</div>
					) : (
						<Document
							key={cvUrl}
							file={cvUrl}
							onLoadSuccess={handleDocumentLoad}
							onLoadError={handleDocumentError}
							loading={
								<p className="resume-pdf-message">
									{language === "es"
										? "Cargando documento..."
										: "Loading document..."}
								</p>
							}
							error={
								<p className="resume-pdf-message">
									{language === "es"
										? "Error al cargar el PDF."
										: "Error loading PDF."}
								</p>
							}
						>
							{numPages &&
								pdfWidth > 0 &&
								Array.from(new Array(numPages), (_, index) => (
									<div
										className="resume-pdf-page"
										key={`${cvUrl}-${index + 1}`}
									>
										<Page
											pageNumber={index + 1}
											width={pdfWidth}
											renderTextLayer={false}
											renderAnnotationLayer={false}
										/>

										<span className="resume-pdf-page-number">
											{index + 1} / {numPages}
										</span>
									</div>
								))}
						</Document>
					)}
				</div>
			</div>
		</section>
	);
}

export default Resume;
