import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Utensils, Star, AlertTriangle } from 'lucide-react';
import L from 'leaflet';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const getCustomIcon = (status, price, rating) => {
  let color = 'blue'; 
  if (status === 'Hidden Gem') color = 'violet'; 
  else if (status === 'Critical Outlier') color = 'red'; 
  else if (price === '$' && rating >= 4.3) color = 'green'; 

  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34]
  });
};

export default function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('http://localhost:5000/api/restaurants')
      .then((res) => res.json())
      .then((data) => setRestaurants(data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  const filteredRestaurants = restaurants.filter(r => {
    if (filter === 'All') return true;
    return r.status === filter;
  });

  const gemsCount = restaurants.filter(r => r.status === 'Hidden Gem').length;
  const criticalCount = restaurants.filter(r => r.status === 'Critical Outlier').length;

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#0d0e15', fontFamily: 'sans-serif' }}>
      <div style={{ 
        width: '350px', padding: '25px', backgroundColor: '#121420', borderRight: '2px solid #222538',
        boxShadow: '4px 0 15px rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', flexDirection: 'column', gap: '24px' 
      }}>
        <div>
          <h2 className="neon-text-pink" style={{ margin: 0, fontSize: '24px', letterSpacing: '1px' }}>LHR CULINARY</h2>
          <p style={{ color: '#8fa0dd', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', marginTop: '4px', letterSpacing: '2px' }}>Geospatial Telemetry</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div onClick={() => setFilter('All')} style={{ 
            padding: '14px', borderRadius: '8px', backgroundColor: filter === 'All' ? '#1c2035' : '#161925', 
            border: filter === 'All' ? '1px solid #00f0ff' : '1px solid #222538', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px'
          }}>
            <Utensils size={20} color="#00f0ff" />
            <div>
              <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase' }}>Total Nodes</div>
              <div style={{ fontWeight: 'bold', fontSize: '20px', color: '#00f0ff' }}>{restaurants.length}</div>
            </div>
          </div>

          <div onClick={() => setFilter('Hidden Gem')} style={{ 
            padding: '14px', borderRadius: '8px', backgroundColor: filter === 'Hidden Gem' ? '#2c1a3d' : '#161925', 
            border: filter === 'Hidden Gem' ? '1px solid #bd00ff' : '1px solid #222538', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px'
          }}>
            <Star size={20} color="#bd00ff" />
            <div>
              <div style={{ fontSize: '11px', color: '#a8a29e', textTransform: 'uppercase' }}>Gems Processed</div>
              <div className="neon-text-purple" style={{ fontWeight: 'bold', fontSize: '20px' }}>{gemsCount}</div>
            </div>
          </div>

          <div onClick={() => setFilter('Critical Outlier')} style={{ 
            padding: '14px', borderRadius: '8px', backgroundColor: filter === 'Critical Outlier' ? '#3d1620' : '#161925', 
            border: filter === 'Critical Outlier' ? '1px solid #ff0055' : '1px solid #222538', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px'
          }}>
            <AlertTriangle size={20} color="#ff0055" />
            <div>
              <div style={{ fontSize: '11px', color: '#a8a29e', textTransform: 'uppercase' }}>Anomaly Warnings</div>
              <div style={{ fontWeight: 'bold', fontSize: '20px', color: '#ff0055' }}>{criticalCount}</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 'auto', borderTop: '1px solid #222538', paddingTop: '20px', fontSize: '13px', color: '#94a3b8' }}>
          <h4 className="neon-text-pink" style={{ margin: '0 0 12px 0', fontSize: '13px', letterSpacing: '1px' }}>CHART CLASSIFICATION:</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#bd00ff', boxShadow: '0 0 8px #bd00ff' }}></span> Hidden Gem</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ff0055', boxShadow: '0 0 8px #ff0055' }}></span> Anomaly Outlier</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#00ff66', boxShadow: '0 0 8px #00ff66' }}></span> High Value Spot ($)</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#00f0ff', boxShadow: '0 0 8px #00f0ff' }}></span> Standard Node</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, height: '100%' }}>
        <MapContainer center={[31.4900, 74.3400]} zoom={12} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {filteredRestaurants.map((res) => (
            <Marker key={res.id} position={[res.lat, res.lng]} icon={getCustomIcon(res.status, res.price_tier, res.rating)}>
              <Popup>
                <div style={{ padding: '2px', fontFamily: 'monospace' }}>
                  <h3 className="neon-text-pink" style={{ margin: '0 0 8px 0', fontSize: '14px' }}>{res.name}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11px', color: '#cbd5e1' }}>
                    <div><b>ZONE:</b> {res.hub.toUpperCase()}</div>
                    <div><b>TYPE:</b> {res.cuisine.toUpperCase()}</div>
                    <div><b>COST:</b> <span style={{ color: '#00ff66' }}>{res.price_tier}</span></div>
                    <div style={{ marginTop: '6px', borderTop: '1px solid #334155', paddingTop: '6px', fontSize: '12px', color: '#00f0ff' }}>
                      ⭐ <b>{res.rating}</b> ({res.review_count} REVIEWS)
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}