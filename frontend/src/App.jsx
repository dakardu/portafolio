import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Projects from "./pages/Projects/Projects";
import Resume from "./pages/Resume/Resume";

import ScrollToTop from "./components/common/ScrollToTop/ScrollToTop";
import NavBar from "./components/common/Navbar/NavBar";
import Footer from "./components/common/Footer/Footer";
import AdminProjects from "./pages/Admin/Adminprojects";
import AdminLogin from "./pages/Admin/AdminLogin";
import ProjectEditor from "./components/admin/ProjectEditor/ProjectEditor";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminEntry from "./pages/Admin/AdminEntry";
import Adminlayout from "./pages/Admin/AdminLayout";
import ProjectDetails from "./pages/Projects/ProjectDetails/ProjectDetails";

function App() {
	return (
		<>
			<ScrollToTop />

			<NavBar />

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/projects" element={<Projects />} />
				<Route path="/projects/:slug" element={<ProjectDetails />} />
				<Route path="/resume" element={<Resume />} />
				<Route path="/admin" element={<AdminEntry />} />
				<Route path="/admin/Login" element={<AdminLogin />} />

				<Route element={<ProtectedRoute />}>
					<Route element={<Adminlayout />}>
						<Route
							path="/admin/projects"
							element={<AdminProjects />}
						/>

						<Route
							path="/admin/projects/:id/edit"
							element={<ProjectEditor />}
						/>
					</Route>
				</Route>
			</Routes>

			<Footer />
		</>
	);
}

export default App;
