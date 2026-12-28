// import SpecializationCard from '../../components/SpecializationCard/specializationCard'
// import specializations from '../../Data/specializations'
// import './Services.css'

// export default function Services() {
//   return (
//     <div className="services">
//       <div className="services-container">
//         <div className="services-header"> 
//           <h1 className="services-title">Nuestros Servicios</h1>
//           <h2 className="services-Stitle">Atencion Integral e interdisciplinaria</h2>

//           <hr className="services-line"/>
//           <p className="services-Ftext">
//             Un equipo de profesionales de distintas disciplinas trabajando de manera conjunta para brindar una atencion integral, personalizada y de calidad.
//           </p>

//           <div className="services-text-specialization"> 
//             <hr className="services-line-specialization"/>
//             <h3 className="services-specialization">Áreas de Especialización</h3>
//             <hr className="services-line-specialization"/>
//           </div>


//           <div className="specializations-container">
//         {specializations.map(specialization => (
//           <SpecializationCard
//             key={specialization.id}
//             name={specialization.specialty}
//             image={specialization.image}
//             text={specialization.text}
//           />
//         ))  
//         }
//         </div>
//         </div>

//       </div>
//     </div>
//   )
// }
import SpecializationCard from '../../components/SpecializationCard/specializationCard'
import specializations from '../../Data/specializations'
import './Services.css'

export default function Services() {
  return (
    <section className="services">
      <div className="services-container">

        <div className="services-header">
          <h1 className="services-title">Nuestros Servicios</h1>

          <h2 className="services-Stitle">
            Atención Integral e interdisciplinaria
          </h2>

          <hr className="services-line" />

          <p className="services-Ftext">
            Un equipo de profesionales de distintas disciplinas trabajando
            de manera conjunta para brindar una atención integral,
            personalizada y de calidad.
          </p>

          <div className="services-text-specialization">
            <hr className="services-line-specialization" />

            <h3 className="services-specialization">
              Áreas de Especialización
            </h3>

            <hr className="services-line-specialization" />
          </div>
        </div>

        <div className="specializations-container">
          {specializations.map(specialization => (
            <SpecializationCard
              key={specialization.id}
              specialty={specialization.specialty}
              image={specialization.image}
              text={specialization.text}
            />
          ))}
        </div>

      </div>
    </section>
  )
}