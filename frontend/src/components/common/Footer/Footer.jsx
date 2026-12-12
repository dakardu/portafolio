import "./footer.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaFilePdf } from "react-icons/fa";

function Footer() {
	return (
		<footer className="footer">
			<div className="footer-content">
				<h3>Dagoberto Duran</h3>

				<div className="footer-roles">
					<span>Cloud Engineer</span>
					<span className="footer-separator">|</span>

					<span>System Administrator</span>
					<span className="footer-separator">|</span>

					<span>DevOps</span>
				</div>

				<div className="footer-links">
					<a
						href="https://github.com/dakardu"
						target="_blank"
						rel="noreferrer"
					>
						<FaGithub />
					</a>

					<a
						href="https://linkedin.com/in/dagobertoduran"
						target="_blank"
						rel="noreferrer"
					>
						<FaLinkedin />
					</a>

					<a
						href="https://mail.google.com/mail/?view=cm&fs=1&to=unodago@email.com"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Enviar correo electrónico"
						title="Enviar correo electrónico"
					>
						<MdEmail />
					</a>

					<a
						href="/resume/CV_ES.pdf"
						target="_blank"
						rel="noreferrer"
						aria-label="Ver currículum en español"
						title="Ver currículum en español"
					>
						<FaFilePdf />
					</a>
				</div>

				<small>© 2026 Dagoberto Duran</small>
			</div>
		</footer>
	);
}

export default Footer;
