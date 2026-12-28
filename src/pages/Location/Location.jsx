import MapLocation from '../../components/MapLocation/MapLocation.jsx';
import './Location.css';

export default function Location() {
    return (
        <section className="location">

            <div className="location-container">

                <div className="location-header">
                    <h1>Nuestra ubicación</h1>
                    <p>
                        Estamos cerca para acompañarte.
                        Conocé nuestro espacio de atención.
                    </p>
                </div>

                <div className="location-content">

                    <div className="location-info">

                        <h2>Visitanos</h2>

                        <div className="location-item">
                            <h3>📍 Dirección</h3>
                            <p>Alvear 645, villa Carlos Paz</p>
                        </div>

                        <div className="location-item">
                            <h3>🕒 Horarios</h3>
                            <p>A determinar con cita previa</p>
                        </div>

                        <div className="location-item">
                            <h3>📞 Contacto</h3>
                            <p>Proximamente...</p>
                        </div>

                    </div>

                    <div className="location-map">
                        <MapLocation />
                    </div>

                </div>

            </div>

        </section>
    );
}