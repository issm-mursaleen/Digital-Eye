import { useState } from 'react'
import { X, AlertTriangle, Eye, MapPin, Clock, Shield, Zap } from 'lucide-react'
import cameras from '../data/cameras.json'
import events from '../data/events.json'

export default function Surveillance() {
    const [selectedCamera, setSelectedCamera] = useState(null)
    const [selectedEvent, setSelectedEvent] = useState(null)

    const getRiskColor = (level) => {
        switch (level) {
            case 'Critical': return 'var(--accent-red)'
            case 'High': return 'var(--accent-amber)'
            case 'Medium': return 'var(--accent-blue)'
            case 'Low': return 'var(--accent-green)'
            default: return 'var(--text-secondary)'
        }
    }

    return (
        <div>
            <div className="page-header">
                <h2>AI Surveillance Monitoring</h2>
                <p>Live CCTV feeds with AI-powered event detection and automated alerts</p>
            </div>

            <div className="grid-2-1">
                {/* Camera Grid or Enlarged View */}
                <div>
                    {selectedCamera ? (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                <h3 style={{ fontSize: 15, fontWeight: 700 }}>{selectedCamera.name}</h3>
                                <button className="btn btn-outline btn-sm" onClick={() => setSelectedCamera(null)}>
                                    <X size={14} /> Back to Grid
                                </button>
                            </div>
                            <div className="enlarged-camera">
                                <video src={selectedCamera.video} autoPlay loop muted playsInline />
                                <div className="camera-live-badge">LIVE</div>
                                <div className="camera-overlay-large">
                                    <div>
                                        <h3>{selectedCamera.name}</h3>
                                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                                            {selectedCamera.location} • {selectedCamera.zone}
                                        </div>
                                    </div>
                                    <span className={`badge ${selectedCamera.status}`}>{selectedCamera.status}</span>
                                </div>
                            </div>
                            <div className="card" style={{ padding: 16 }}>
                                <div className="detail-row">
                                    <span className="detail-label">Camera ID</span>
                                    <span className="detail-value" style={{ fontFamily: 'JetBrains Mono' }}>{selectedCamera.id}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Location</span>
                                    <span className="detail-value">{selectedCamera.location}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Security Zone</span>
                                    <span className="detail-value">{selectedCamera.zone}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Status</span>
                                    <span className={`badge ${selectedCamera.status}`}>{selectedCamera.status}</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="section-header">
                                <h3>Live Camera Feeds</h3>
                                <span className="count">{cameras.length} cameras</span>
                            </div>
                            <div className="camera-grid">
                                {cameras.map(cam => (
                                    <div key={cam.id} className="camera-card" onClick={() => setSelectedCamera(cam)}>
                                        <video src={cam.video} autoPlay loop muted playsInline />
                                        <div className="camera-live-badge">LIVE</div>
                                        <div className="camera-overlay">
                                            <span className="camera-name">{cam.name}</span>
                                            <span className={`cam-status ${cam.status}`}>{cam.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* AI Event Alerts Sidebar */}
                <div>
                    <div className="section-header">
                        <h3>🤖 AI Event Alerts</h3>
                        <span className="count">{events.length} alerts</span>
                    </div>
                    <div className="alert-feed" style={{ maxHeight: 'calc(100vh - 200px)' }}>
                        {events.map(event => (
                            <div key={event.id} className="alert-item" onClick={() => setSelectedEvent(event)}>
                                <div className="alert-icon" style={{ background: `${getRiskColor(event.riskLevel)}15`, color: getRiskColor(event.riskLevel) }}>
                                    <AlertTriangle size={14} />
                                </div>
                                <div className="alert-content">
                                    <div className="alert-type" style={{ fontSize: 12 }}>{event.type}</div>
                                    <div className="alert-meta">
                                        <span style={{ fontSize: 10 }}><MapPin size={9} /> {event.camera}</span>
                                    </div>
                                    <div className="confidence-bar" style={{ marginTop: 4 }}>
                                        <div className="bar-track">
                                            <div className="bar-fill" style={{ width: `${event.confidence}%`, background: getRiskColor(event.riskLevel) }} />
                                        </div>
                                        <span className="bar-label" style={{ color: getRiskColor(event.riskLevel), fontSize: 9 }}>{event.confidence}%</span>
                                    </div>
                                </div>
                                <span className={`badge ${event.riskLevel.toLowerCase()}`} style={{ fontSize: 9 }}>{event.riskLevel}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Event Playback Modal */}
            {selectedEvent && (
                <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
                    <div className="modal wide" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>🎬 Event Playback — {selectedEvent.id}</h3>
                            <button className="modal-close" onClick={() => setSelectedEvent(null)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20 }}>
                                {/* Video Playback */}
                                <div>
                                    <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-subtle)', marginBottom: 12 }}>
                                        <video src={selectedEvent.video} controls autoPlay muted style={{ width: '100%', display: 'block' }} />
                                    </div>
                                    <div style={{ padding: 14, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                                        <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase' }}>AI Analysis</div>
                                        <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{selectedEvent.description}</div>
                                    </div>
                                </div>

                                {/* Event Details */}
                                <div>
                                    <div style={{ marginBottom: 16 }}>
                                        <span className={`badge ${selectedEvent.riskLevel.toLowerCase()}`} style={{ fontSize: 12, padding: '5px 14px' }}>
                                            {selectedEvent.riskLevel} RISK
                                        </span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label"><Eye size={12} /> Event Type</span>
                                        <span className="detail-value" style={{ fontSize: 12 }}>{selectedEvent.type}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label"><MapPin size={12} /> Location</span>
                                        <span className="detail-value" style={{ fontSize: 12 }}>{selectedEvent.location}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label"><Shield size={12} /> Camera</span>
                                        <span className="detail-value" style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>{selectedEvent.camera}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label"><Clock size={12} /> Timestamp</span>
                                        <span className="detail-value" style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>
                                            {new Date(selectedEvent.timestamp).toLocaleString('en-GB')}
                                        </span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label"><Zap size={12} /> AI Confidence</span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            <div style={{ width: 80, height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
                                                <div style={{ width: `${selectedEvent.confidence}%`, height: '100%', background: getRiskColor(selectedEvent.riskLevel), borderRadius: 3 }} />
                                            </div>
                                            <span style={{ fontWeight: 700, fontFamily: 'JetBrains Mono', fontSize: 12, color: getRiskColor(selectedEvent.riskLevel) }}>{selectedEvent.confidence}%</span>
                                        </div>
                                    </div>

                                    <div style={{ marginTop: 16, padding: 14, background: 'var(--accent-cyan-dim)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,229,255,0.2)' }}>
                                        <div style={{ fontSize: 10, color: 'var(--accent-cyan)', marginBottom: 6, fontWeight: 700, textTransform: 'uppercase' }}>Recommended Action</div>
                                        <div style={{ fontSize: 12, lineHeight: 1.5 }}>{selectedEvent.recommendedAction}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
