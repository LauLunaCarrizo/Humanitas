import './SpecializationCard.css'

// export default function SpecializationCard({ specialty, image, text }) {

//     return(<>
//     <div className="specialization-card" style={{ backgroundImage: `url(${image})` }}>
//             <img src={image} alt={specialty} />
//             <h2>{specialty}</h2>
//             <p>{text}</p>
//     </div>
// </>
// )
// }
export default function SpecializationCard({ specialty, image, text }) {
return (
<div className="specialization-card">
<div className="specialization-card__icon">
<img src={image} alt={specialty} />
</div>

        <h2>{specialty}</h2>
        <p>{text}</p>
    </div>
)

}