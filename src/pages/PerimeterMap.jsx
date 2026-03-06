import { useState } from 'react'
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { X, AlertTriangle, MapPin, Shield } from 'lucide-react'
import perimeterData from '../data/perimeterZones.json'

// Custom marker icons
const createIcon = (color) => L.divIcon({
    className: '',
    html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 0 10px ${color}80;"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
})

const guardPostIcon = L.divIcon({
    className: '',
    html: `<div style="width:20px;height:20px;border-radius:4px;background:#00e676;border:2px solid white;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:bold;color:#000;box-shadow:0 0 10px #00e67680;">G</div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
})

const gateIcon = L.divIcon({
    className: '',
    html: `<div style="width:20px;height:20px;border-radius:4px;background:#448aff;border:2px solid white;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:bold;color:white;box-shadow:0 0 10px #448aff80;">⬛</div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
})

const eventIcon = (risk) => {
    const color = risk > 85 ? '#ff1744' : risk > 70 ? '#ffb300' : '#448aff'
    return L.divIcon({
        className: '',
        html: `<div style="width:22px;height:22px;border-radius:50%;background:${color};border:3px solid white;display:flex;align-items:center;justify-content:center;font-size:11px;color:white;box-shadow:0 0 14px ${color}90;animation:pulse 2s infinite;">⚠</div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
    })
}

export default function PerimeterMap() {
    const [selectedEvent, setSelectedEvent] = useState(null)

    return (
        <div>
            <div className="page-header">
                <h2>Digital Fence & Perimeter Monitoring</h2>
                <p>AI-powered perimeter intrusion detection and zone monitoring</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: selectedEvent ? '1fr 380px' : '1fr', gap: 16, height: 'calc(100vh - 180px)' }}>
                {/* Map */}
                <div className="map-container">
                    <MapContainer
                        center={perimeterData.facility.center}
                        zoom={perimeterData.facility.zoom}
                        style={{ height: '100%', width: '100%' }}
                        zoomControl={true}
                    >
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution="Digital Eye Perimeter System"
                        />

                        {/* Security Zones */}
                        {perimeterData.zones.map(zone => (
                            <Polygon
                                key={zone.id}
                                positions={zone.coords}
                                pathOptions={{
                                    color: zone.color,
                                    fillColor: zone.color,
                                    fillOpacity: 0.15,
                                    weight: 2,
                                    dashArray: zone.type === 'perimeter' ? '10 5' : undefined,
                                }}
                            >
                                <Popup>
                                    <div style={{ fontFamily: 'Inter, sans-serif' }}>
                                        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{zone.name}</div>
                                        <div style={{ fontSize: 11, color: '#666', textTransform: 'uppercase' }}>{zone.type}</div>
                                    </div>
                                </Popup>
                            </Polygon>
                        ))}

                        {/* Guard Posts */}
                        {perimeterData.guardPosts.map(post => (
                            <Marker key={post.id} position={post.position} icon={guardPostIcon}>
                                <Popup>
                                    <div style={{ fontFamily: 'Inter, sans-serif' }}>
                                        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{post.name}</div>
                                        <div style={{ fontSize: 11, color: '#666' }}>Guards: {post.guards}</div>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}

                        {/* Gates */}
                        {perimeterData.gates.map(gate => (
                            <Marker key={gate.id} position={gate.position} icon={gateIcon}>
                                <Popup>
                                    <div style={{ fontFamily: 'Inter, sans-serif' }}>
                                        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{gate.name}</div>
                                        <div style={{ fontSize: 11, color: gate.status === 'open' ? '#00c853' : '#ff1744', fontWeight: 600 }}>
                                            {gate.status.toUpperCase()}
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}

                        {/* Event Markers */}
                        {perimeterData.events.map(event => (
                            <Marker
                                key={event.id}
                                position={event.position}
                                icon={eventIcon(event.riskScore)}
                                eventHandlers={{ click: () => setSelectedEvent(event) }}
                            >
                                <Popup>
                                    <div style={{ fontFamily: 'Inter, sans-serif' }}>
                                        <div style={{ fontWeight: 700, fontSize: 12 }}>{event.type}</div>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>

                {/* Event Analysis Panel */}
                {selectedEvent && (
                    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <h3 style={{ fontSize: 15, fontWeight: 700 }}>🛡️ AI Event Analysis</h3>
                            <button className="modal-close" onClick={() => setSelectedEvent(null)}><X size={18} /></button>
                        </div>

                        <div style={{ marginBottom: 16 }}>
                            <span className={`badge ${selectedEvent.riskScore > 85 ? 'critical' : selectedEvent.riskScore > 70 ? 'high' : 'medium'}`} style={{ fontSize: 12, padding: '5px 14px' }}>
                                {selectedEvent.riskScore > 85 ? 'CRITICAL' : selectedEvent.riskScore > 70 ? 'HIGH' : 'MEDIUM'} RISK
                            </span>
                        </div>

                        <div className="detail-row">
                            <span className="detail-label">Event Type</span>
                            <span className="detail-value" style={{ fontSize: 13 }}>{selectedEvent.type}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label">Event ID</span>
                            <span className="detail-value" style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>{selectedEvent.id}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label">Risk Score</span>
                            <div className="risk-meter">
                                <div className="meter-bar">
                                    <div className="meter-fill" style={{
                                        width: `${selectedEvent.riskScore}%`,
                                        background: selectedEvent.riskScore > 85 ? 'var(--accent-red)' : selectedEvent.riskScore > 70 ? 'var(--accent-amber)' : 'var(--accent-blue)'
                                    }} />
                                </div>
                                <span style={{ fontWeight: 700, fontFamily: 'JetBrains Mono', fontSize: 13 }}>{selectedEvent.riskScore}</span>
                            </div>
                        </div>

                        <div style={{ marginTop: 16, padding: 14, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 6, fontWeight: 700, textTransform: 'uppercase' }}>Event Description</div>
                            <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{selectedEvent.description}</div>
                        </div>

                        <div style={{ marginTop: 12, padding: 14, background: 'var(--accent-cyan-dim)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,229,255,0.2)' }}>
                            <div style={{ fontSize: 10, color: 'var(--accent-cyan)', marginBottom: 6, fontWeight: 700, textTransform: 'uppercase' }}>Suggested Response</div>
                            <div style={{ fontSize: 12, lineHeight: 1.5 }}>{selectedEvent.suggestedResponse}</div>
                        </div>

                        <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                            <button className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                                <Shield size={14} /> Dispatch QRF
                            </button>
                            <button className="btn btn-danger btn-sm" style={{ flex: 1 }}>
                                <AlertTriangle size={14} /> Lockdown
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
