import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
import { useEffect } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';

const DefaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize:[25, 41],
    iconAnchor:[12, 41],
    popupAnchor: [1, -34],
    shadowSize:[41, 41],
});


export interface LokasiItem {
    id: number;
    nama_lokasi: string;
    latitude: number;
    longitude: number;
}

function MapController({ lokasis }: { lokasis: LokasiItem[] }) {
    const map = useMap();

    useEffect(() => {
        const container = map.getContainer();

        // Pantau perubahan ukuran kontainer (misal saat sidebar dibuka/tutup)
        const resizeObserver = new ResizeObserver(() => {
            map.invalidateSize();
        });
        resizeObserver.observe(container);

        // Hitung ulang ukuran dan zoom ke semua marker
        const timer = setTimeout(() => {
            map.invalidateSize();
            if (lokasis.length === 1) {
                map.setView([lokasis[0].latitude, lokasis[0].longitude], 13);
            } else if (lokasis.length > 1) {
                const bounds = L.latLngBounds(lokasis.map((loc) => [loc.latitude, loc.longitude]));
                map.fitBounds(bounds, { padding: [50, 50] });
            }
        }, 200);

        return () => {
            resizeObserver.disconnect();
            clearTimeout(timer);
        };
    }, [lokasis, map]);

    return null;
}

export default function PetaSebaran({ lokasis }: { lokasis: LokasiItem[] }) {
    const defaultCenter: [number, number] =
        lokasis.length > 0 ? [lokasis[0].latitude, lokasis[0].longitude] : [-2.5489, 118.0149];

    return (
        <div className="w-full h-[calc(100vh-11rem)] min-h-[500px] rounded-xl overflow-hidden relative z-0">
            <MapContainer
                center={defaultCenter}
                zoom={5}
                scrollWheelZoom={true}
                style={{ width: '100%', height: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapController lokasis={lokasis} />

                {lokasis.map((item) => (
                    <Marker key={item.id} position={[item.latitude, item.longitude]}>
                        <Popup>
                            <div className="text-sm">
                                <p className="font-bold">{item.nama_lokasi}</p>
                                <p className="text-gray-600 text-xs">
                                    {item.latitude}, {item.longitude}
                                </p>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
