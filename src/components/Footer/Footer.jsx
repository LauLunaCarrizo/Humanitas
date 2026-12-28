
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-developer">

        <div className="footer-developer-info">
          <span>Sitio web desarrollado por</span>
          <h3>Lautaro Luna Carrizo</h3>
          <p>Desarrollador Web</p>
        </div>

        <div className="footer-developer-links">

          <a
            href="https://github.com/LauLunaCarrizo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-github"></i>
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/lautaro-luna-carrizo-73311b299/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-linkedin"></i>
            LinkedIn
          </a>

          <a href="mailto:lautaropp03@outlook.com">
            <i className="fa-regular fa-envelope"></i>
            Email
          </a>

        </div>

      </div>

      <div className="footer-copyright">
        © 2026 Humanitas. Todos los derechos reservados.
      </div>

    </footer>
  )
}
