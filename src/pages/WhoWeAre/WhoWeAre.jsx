import './WhoWeAre.css';

import ProfileCard from '../../components/ProfileCard/ProfileCard';
import profiles from '../../Data/profiles';

export default function WhoWeAre() {
  return (
    <section className="professionals-section">

      <div className="professionals-header">
        <span className="professionals-eyebrow">
          NUESTRO EQUIPO
        </span>

        <h2>Conocé a nuestros profesionales</h2>

        <p>
          Contamos con un equipo interdisciplinario
          comprometido con el acompañamiento y el
          bienestar integral de cada persona.
        </p>
      </div>

      <div className="professionals-grid">

        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            profile={profile}
          />
        ))}

      </div>

    </section>
  );
}