import { useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom ISS marker icon
const ISSIcon = L.icon({
  iconUrl:
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="15" fill="#2563eb" stroke="#ffffff" stroke-width="3"/>
        <path d="M10 24h28M24 10v28M15 15l18 18M33 15L15 33" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="24" cy="24" r="4" fill="#f59e0b"/>
      </svg>
    `),
  iconSize: [42, 42],
  iconAnchor: [21, 21],
  popupAnchor: [0, -18],
});

const SmoothMapUpdater = ({ center }) => {
  const map = useMap();

  useEffect(() => {
    map.flyTo(center, map.getZoom(), {
      animate: true,
      duration: 1.2,
    });
  }, [center, map]);

  return null;
};

const ISSMap = ({ position, locations = [] }) => {
  if (!position) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
        <p className="text-gray-600 dark:text-gray-400">Loading map...</p>
      </div>
    );
  }

  const mapCenter = [position.latitude, position.longitude];
  const pathCoordinates = locations.map(loc => [loc.lat, loc.lng]);

  return (
    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={mapCenter}
        zoom={3}
        zoomControl
        style={{ height: '100%', width: '100%' }}
      >
        <SmoothMapUpdater center={mapCenter} />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />

        {/* ISS Path */}
        {pathCoordinates.length > 1 && (
          <Polyline
            positions={pathCoordinates}
            color="#3b82f6"
            weight={2}
            opacity={0.7}
            dashArray="5, 5"
          />
        )}

        {/* ISS Current Position */}
        <Marker
          position={mapCenter}
          icon={ISSIcon}
        >
          <Tooltip direction="top" offset={[0, -18]} opacity={1} permanent={false}>
            ISS current position
          </Tooltip>
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">International Space Station</p>
              <p>Lat: {position.latitude.toFixed(4)}°</p>
              <p>Lon: {position.longitude.toFixed(4)}°</p>
              <p>Speed: {position.speed?.toFixed(2) || 0} km/h</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default ISSMap;
