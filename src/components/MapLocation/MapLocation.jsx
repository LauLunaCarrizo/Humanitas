
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

import 'leaflet/dist/leaflet.css';
import './MapLocation.css';

// Reemplazar por las coordenadas reales de la oficina
const officePosition = [-31.417826417311442, -64.49020433521464];

const officeIcon = L.icon({
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

export default function MapLocation() {
    return (
        <div className="map-location">
            <MapContainer
                center={officePosition}
                zoom={16}
                scrollWheelZoom={false}
                className="leaflet-map"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Marker
                    position={officePosition}
                    icon={officeIcon}
                >
                    <Popup>
                        <strong>Nuestra oficina</strong>
                        <br />
                        Atención presencial.
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
}
