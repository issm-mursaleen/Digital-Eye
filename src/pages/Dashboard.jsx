import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, Shield, Users, Activity, Radio, Eye, Clock, MapPin, Zap } from 'lucide-react'
import events from '../data/events.json'
import cameras from '../data/cameras.json'
import incidents from '../data/incidents.json'
import guards from '../data/guards.json'

export default function Dashboard() {
    const navigate = useNavigate()
    const [selectedAlert, setSelectedAlert] = useState(null)

    const activeAlerts = events.length
    const activeIncidents = incidents.filter(i => i.status === 'Active').length
    const guardsOnDuty = guards.filter(g => g.status === 'On Duty').length
    const criticalEvents = events.filter(e => e.riskLevel === 'Critical').length

    const getRiskColor = (level) => {
        switch (level) {
            case 'Critical': return 'var(--accent-red)'
            case 'High': return 'var(--accent-amber)'
            case 'Medium': return 'var(--accent-blue)'
            case 'Low': return 'var(--accent-green)'
            default: return 'var(--text-secondary)'
        }
    }

    const getAlertIcon = (type) => {
        switch (true) {
            case type.includes('Loitering'): return <Eye size={16} />
            case type.includes('Perimeter'): return <Radio size={16} />
            case type.includes('Unauthorized'): return <Shield size={16} />
            case type.includes('Camera'): return <Eye size={16} />
            case type.includes('Weapon'): return <AlertTriangle size={16} />
            case type.includes('Guard'): return <Users size={16} />
            case type.includes('Vehicle'): return <Activity size={16} />
            case type.includes('Crowd'): return <Users size={16} />
            case type.includes('Package'): return <AlertTriangle size={16} />
            default: return <Zap size={16} />
        }
    }

    return (
        <div>
            <div className="page-header">
                <h2>Command Centre Overview</h2>
                <p>Real-time operational status across all security systems</p>
            </div>

            {/* KPI Cards */}
            <div className="kpi-grid">
                <div className="kpi-card">
                    <div className="kpi-icon red"><AlertTriangle size={22} /></div>
                    <div className="kpi-info">
                        <h3>{activeAlerts}</h3>
                        <p>Active Alerts</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon amber"><Zap size={22} /></div>
                    <div className="kpi-info">
                        <h3>{activeIncidents}</h3>
                        <p>Active Incidents</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon green"><Users size={22} /></div>
                    <div className="kpi-info">
                        <h3>{guardsOnDuty}</h3>
                        <p>Guards On-Duty</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon cyan"><Activity size={22} /></div>
                    <div className="kpi-info">
                        <h3 style={{ color: 'var(--accent-green)', fontSize: 16 }}>OPERATIONAL</h3>
                        <p>System Status</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon purple"><Shield size={22} /></div>
                    <div className="kpi-info">
                        <h3 style={{ color: 'var(--accent-red)', fontSize: 20 }}>BRAVO</h3>
                        <p>Threat Level</p>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid-2-1">
                {/* Alert Feed */}
                <div>
                    <div className="section-header">
                        <h3>🔴 Live Event Alert Feed</h3>
                        <span className="count">{events.length} events</span>
                    </div>
                    <div className="alert-feed">
                        {events.map(event => (
                            <div key={event.id} className="alert-item" onClick={() => setSelectedAlert(event)}>
                                <div className="alert-icon" style={{ background: `${getRiskColor(event.riskLevel)}15`, color: getRiskColor(event.riskLevel) }}>
                                    {getAlertIcon(event.type)}
                                </div>
                                <div className="alert-content">
                                    <div className="alert-type">{event.type}</div>
                                    <div className="alert-meta">
                                        <span><MapPin size={10} /> {event.location}</span>
                                        <span>{event.camera}</span>
                                    </div>
                                    <div className="confidence-bar">
                                        <div className="bar-track">
                                            <div className="bar-fill" style={{ width: `${event.confidence}%`, background: getRiskColor(event.riskLevel) }} />
                                        </div>
                                        <span className="bar-label" style={{ color: getRiskColor(event.riskLevel) }}>{event.confidence}%</span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                                    <span className={`badge ${event.riskLevel.toLowerCase()}`}>{event.riskLevel}</span>
                                    <span className="alert-time">{new Date(event.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mini Camera Grid */}
                <div style={{ maxHeight: 'calc(100vh - 230px)', overflowY: 'auto', paddingRight: 4 }}>
                    <div className="section-header">
                        <h3>📹 Priority Feeds</h3>
                        <span className="count">{cameras.filter(c => c.status === 'online').length} online</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                        {cameras.slice(0, 4).map(cam => (
                            <div key={cam.id} className="camera-card" style={{ aspectRatio: '16/10' }} onClick={() => navigate('/surveillance')}>
                                <video src={cam.video} autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div className="camera-live-badge">LIVE</div>
                                <div className="camera-overlay">
                                    <span className="camera-name">{cam.name}</span>
                                    <span className={`cam-status ${cam.status}`}>{cam.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Critical Alerts Summary */}
                    <div style={{ marginTop: 20 }}>
                        <div className="section-header">
                            <h3>⚠️ Critical Events</h3>
                            <span className="count">{criticalEvents} events</span>
                        </div>
                        {events.filter(e => e.riskLevel === 'Critical').slice(0, 3).map(event => (
                            <div key={event.id} style={{
                                padding: '10px 14px',
                                background: 'var(--accent-red-dim)',
                                border: '1px solid rgba(255,23,68,0.2)',
                                borderRadius: 'var(--radius-md)',
                                marginBottom: 8,
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }} onClick={() => setSelectedAlert(event)}>
                                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-red)', marginBottom: 2 }}>{event.type}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{event.location} • {event.camera}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Alert Detail Modal */}
            {selectedAlert && (
                <div className="modal-overlay" onClick={() => setSelectedAlert(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Event Detail — {selectedAlert.id}</h3>
                            <button className="modal-close" onClick={() => setSelectedAlert(null)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <div style={{ marginBottom: 16 }}>
                                <span className={`badge ${selectedAlert.riskLevel.toLowerCase()}`} style={{ fontSize: 13, padding: '5px 14px' }}>
                                    {selectedAlert.riskLevel} RISK
                                </span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Event Type</span>
                                <span className="detail-value">{selectedAlert.type}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Location</span>
                                <span className="detail-value">{selectedAlert.location}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Camera</span>
                                <span className="detail-value">{selectedAlert.camera}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Timestamp</span>
                                <span className="detail-value" style={{ fontFamily: 'JetBrains Mono' }}>
                                    {new Date(selectedAlert.timestamp).toLocaleString('en-GB')}
                                </span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">AI Confidence</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{ width: 120, height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
                                        <div style={{ width: `${selectedAlert.confidence}%`, height: '100%', background: getRiskColor(selectedAlert.riskLevel), borderRadius: 3 }} />
                                    </div>
                                    <span style={{ fontWeight: 700, fontFamily: 'JetBrains Mono', color: getRiskColor(selectedAlert.riskLevel) }}>{selectedAlert.confidence}%</span>
                                </div>
                            </div>
                            <div style={{ marginTop: 16, padding: 16, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                                <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase' }}>Description</div>
                                <div style={{ fontSize: 13, lineHeight: 1.6 }}>{selectedAlert.description}</div>
                            </div>
                            <div style={{ marginTop: 12, padding: 16, background: 'var(--accent-cyan-dim)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,229,255,0.2)' }}>
                                <div style={{ fontSize: 11, color: 'var(--accent-cyan)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase' }}>Recommended Action</div>
                                <div style={{ fontSize: 13, lineHeight: 1.6 }}>{selectedAlert.recommendedAction}</div>
                            </div>

                            {selectedAlert.video && (
                                <div style={{ marginTop: 16, borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
                                    <video src={selectedAlert.video} controls autoPlay muted style={{ width: '100%', display: 'block' }} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
