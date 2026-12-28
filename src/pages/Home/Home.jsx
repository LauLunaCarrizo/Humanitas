
import ContactUs from '../ContactUs/ContactUs'
import Services from '../Services/Services'
import Location from '../Location/Location'
import WhoWeAre from '../WhoWeAre/WhoWeAre'
import logo from '../../assets/Logo Humanitas.png'
import './Home.css'

export default function Home() {
  return (
    <>
      {/* INICIO */}
      <section className="home" id="home">

        <div className="home-background-shape shape-one"></div>
        <div className="home-background-shape shape-two"></div>
        <div className="home-background-shape shape-three"></div>

        <div className="home-container">

          {/* CONTENIDO */}
          <div className="home-content">

            <span className="home-eyebrow">
              HUMANITAS — ESPACIO INTERDISCIPLINARIO
            </span>

            <h1>
              Acompañar procesos.
              <br />
              <span className="home-highlight">
                Construir caminos.
              </span>
            </h1>

            <div className="home-description">
              <div className="home-description-line"></div>

              <p>
                Un espacio de orientación y acompañamiento
                donde distintas disciplinas se integran para
                brindar una atención humana, personalizada
                e integral.
              </p>
            </div>

            <div className="home-actions">

              <a href="#services" className="home-button">
                Conocé nuestras prestaciones
                <span>↗</span>
              </a>

              <a href="#contact-us" className="home-link">
                Contactanos
              </a>

            </div>

          </div>

          {/* COMPOSICIÓN DEL LOGO */}
          <div className="home-visual">

            <div className="home-visual-shape"></div>
            <div className="home-visual-circle"></div>

            <div className="home-logo-wrapper">
              <img
                src={logo}
                alt="Logo de Humanitas"
                className="home-logo"
              />
            </div>

            <span className="home-visual-caption">
              HUMANITAS
              <br />
              ATENCIÓN INTEGRAL
            </span>

          </div>

        </div>

        {/* FRANJA INFERIOR */}
        <div className="home-footer">

          <span>INTERDISCIPLINA</span>
          <span>ACOMPAÑAMIENTO</span>
          <span>COMPROMISO</span>

        </div>

      </section>

      {/* QUIÉNES SOMOS */}
      <section id="who-we-are">
        <WhoWeAre />
      </section>

      {/* PRESTACIONES */}
      <section id="services">
        <Services />
      </section>

      {/* UBICACIÓN */}
      <section id="Location">
        <Location />
      </section>

      {/* CONTACTO */}
      <section id="contact-us">
        <ContactUs />
      </section>

    </>
  )
}
