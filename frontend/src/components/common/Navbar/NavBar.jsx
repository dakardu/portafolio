import "./navbar.css";
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";

function NavBar() {
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);

	const menuRef = useRef(null);
	const toggleRef = useRef(null);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 50);
		};

		window.addEventListener("scroll", handleScroll);

		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	useEffect(() => {
		if (!menuOpen) return;

		const handleOutsideClick = (event) => {
			const clickedMenu = menuRef.current?.contains(event.target);
			const clickedToggle = toggleRef.current?.contains(event.target);

			if (!clickedMenu && !clickedToggle) {
				setMenuOpen(false);
			}
		};

		const handleEscape = (event) => {
			if (event.key === "Escape") {
				setMenuOpen(false);
			}
		};

		document.addEventListener("pointerdown", handleOutsideClick);
		document.addEventListener("keydown", handleEscape);

		return () => {
			document.removeEventListener("pointerdown", handleOutsideClick);
			document.removeEventListener("keydown", handleEscape);
		};
	}, [menuOpen]);

	const closeMenu = () => setMenuOpen(false);

	return (
		<nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
			<div className="logo">{"<dagoberto.dev/>"}</div>

			<button
				ref={toggleRef}
				type="button"
				className="menu-toggle"
				onClick={() => setMenuOpen((previous) => !previous)}
				aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
				aria-expanded={menuOpen}
				aria-controls="main-navigation"
			>
				{menuOpen ? "✕" : "☰"}
			</button>

			<ul
				ref={menuRef}
				id="main-navigation"
				className={`nav-links ${menuOpen ? "active" : ""}`}
			>
				<li>
					<NavLink
						to="/"
						onClick={closeMenu}
						className={({ isActive }) => (isActive ? "active" : "")}
					>
						Home
					</NavLink>
				</li>

				<li>
					<NavLink
						to="/about"
						onClick={closeMenu}
						className={({ isActive }) => (isActive ? "active" : "")}
					>
						About
					</NavLink>
				</li>

				<li>
					<NavLink
						to="/projects"
						onClick={closeMenu}
						className={({ isActive }) => (isActive ? "active" : "")}
					>
						Projects
					</NavLink>
				</li>

				<li>
					<NavLink
						to="/resume"
						onClick={closeMenu}
						className={({ isActive }) => (isActive ? "active" : "")}
					>
						Resume
					</NavLink>
				</li>

				<li>
					<NavLink
						to="/admin/login"
						onClick={closeMenu}
						className={({ isActive }) => (isActive ? "active" : "")}
					>
						Admin
					</NavLink>
				</li>
			</ul>
		</nav>
	);
}

export default NavBar;
