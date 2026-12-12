import ".//enconstruccion.css";
import { useEffect } from "react";
import PageBreadcrumb from "../../components/common/PageBreadcrumb/PageBreadcrumb";

function About() {
	useEffect(() => {
		document.title = "About | dagoberto.dev";
	}, []);

	return (
		<>
			<div className="about-breadcrumb">
				<PageBreadcrumb items={["Portfolio", "About"]} />
			</div>

			<div className="construction-container">
				<div className="construction-icon">🚧</div>

				<p>Esta sección se encuentra actualmente en desarrollo.</p>

				<p>Próximamente estará disponible con más contenido.</p>
			</div>
		</>
	);
}

export default About;
