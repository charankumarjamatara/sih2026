import { FC, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';

// Mock data for complaints in Tadepalligudem
const mockComplaints = [
  { id: 1, lat: 16.8123, lng: 81.5316, type: 'Road', severity: 'Critical', ward: 12 },
  { id: 2, lat: 16.8093, lng: 81.5286, type: 'Water', severity: 'High', ward: 14 },
  { id: 3, lat: 16.8053, lng: 81.5356, type: 'Drainage', severity: 'Medium', ward: 8 },
  { id: 4, lat: 16.8143, lng: 81.5326, type: 'Road', severity: 'Critical', ward: 12 },
  { id: 5, lat: 16.8133, lng: 81.5310, type: 'Road', severity: 'High', ward: 12 },
  { id: 6, lat: 16.8013, lng: 81.5416, type: 'Streetlight', severity: 'Low', ward: 3 },
];

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'Critical': return '#DC2626'; // brand-critical
    case 'High': return '#D97706'; // brand-warning
    case 'Medium': return '#F59E0B'; // amber-500
    case 'Low': return '#15803D'; // brand-success
    default: return '#0B3D91';
  }
};

const AdminMap: FC = () => {
  return (
    <div className="h-full w-full relative z-0">
      <MapContainer 
        center={[16.8073, 81.5316]} 
        zoom={14} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        
        {mockComplaints.map((complaint) => (
          <CircleMarker
            key={complaint.id}
            center={[complaint.lat, complaint.lng]}
            pathOptions={{
              color: getSeverityColor(complaint.severity),
              fillColor: getSeverityColor(complaint.severity),
              fillOpacity: 0.6,
              weight: 2
            }}
            radius={complaint.severity === 'Critical' ? 12 : 8}
          >
            <Popup>
              <div className="font-sans">
                <div className="font-bold text-sm mb-1">{complaint.type} Issue</div>
                <div className="text-xs text-gray-600 mb-2">Ward {complaint.ward}</div>
                <div className="inline-block px-2 py-1 rounded text-[10px] font-bold" style={{ backgroundColor: getSeverityColor(complaint.severity) + '20', color: getSeverityColor(complaint.severity) }}>
                  {complaint.severity}
                </div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
};

export default AdminMap;
