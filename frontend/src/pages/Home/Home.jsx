import Hero from "./Hero/Hero";
import SobreMi from "./SobreMi/SobreMi";
import { useEffect } from "react";
import PageBreadcrumb from "../../components/common/PageBreadcrumb/PageBreadcrumb";

function Home() {
	useEffect(() => {
		document.title = "Home | dagoberto.dev";
	}, []);

	return (
		<>
			<div className="home-breadcrumb">
				<PageBreadcrumb items={["Portfolio", "Home"]} />
			</div>

			<Hero />
			<SobreMi />
		</>
	);
}

export default Home;
