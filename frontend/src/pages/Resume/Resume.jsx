import { useEffect, useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadcrumb/PageBreadcrumb";
import "./resume.css";

function Resume() {
	const [language, setLanguage] = useState("es");

	useEffect(() => {
		document.title = "Resume | dagoberto.dev";
	}, []);

	const cvUrl = language === "es" ? "/resume/CV_ES.pdf" : "/resume/CV_EN.pdf";

	const fileName =
		language === "es"
			? "Dagoberto_Duran_CV.pdf"
			: "Dagoberto_Duran_CV_English.pdf";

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
					onClick={() => setLanguage("es")}
				>
					🇪🇸 Español
				</button>

				<button
					className={language === "en" ? "active" : ""}
					onClick={() => setLanguage("en")}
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

			{/* PDF PREVIEW */}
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

				<iframe
					key={cvUrl}
					src={cvUrl}
					title="Dagoberto Duran CV"
					className="resume-pdf"
				/>
			</div>
		</section>
	);
}

export default Resume;
