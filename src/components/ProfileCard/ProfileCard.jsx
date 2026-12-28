import './ProfileCard.css';

export default function ProfileCard({ profile }) {
  return (
    <article className="profile-card">

      <div className="profile-card-image">
        <img
          src={profile.image}
          alt={`Retrato de ${profile.name}`}
        />
      </div>

      <div className="profile-card-content">

        <h3>{profile.name}</h3>

        <span className="profile-card-specialty">
          {profile.specialty}
        </span>

        <div className="profile-card-tuition">

          {profile.tuition1 && (
            <span>{profile.tuition1}</span>
          )}

          {profile.tuition2 && (
            <span>{profile.tuition2}</span>
          )}

        </div>

      </div>

    </article>
  );
}