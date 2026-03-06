import { useState } from 'react'
import { X, Siren, Shield, Users, Lock, ArrowUpRight, CheckCircle, Clock, MapPin, AlertTriangle, Radio } from 'lucide-react'
import incidents from '../data/incidents.json'

export default function Incidents() {
    const [selectedIncident, setSelectedIncident] = useState(null)
    const [dispatchConfirm, setDispatchConfirm] = useState(null)
    const [filterStatus, setFilterStatus] = useState('All')

    const filtered = filterStatus === 'All' ? incidents : incidents.filter(i => i.status === filterStatus)

    const getStatusClass = (status) => {
        switch (status) {
            case 'Active': return 'active'
            case 'Responding': return 'responding'
            case 'Investigating': return 'investigating'
            case 'Resolved': return 'resolved'
            default: return ''
        }
    }

    const getSeverityClass = (severity) => {
        switch (severity) {
            case 'Critical': return 'critical'
            case 'High': return 'high'
            case 'Medium': return 'medium'
            default: return 'low'
        }
    }

    const qrfTeams = ['QRF Alpha', 'QRF Bravo', 'QRF Charlie', 'Patrol Team Delta', 'Response Unit Echo']

    const handleAction = (action, incident) => {
        const team = qrfTeams[Math.floor(Math.random() * qrfTeams.length)]
        const now = new Date().toLocaleString('en-GB')
        setDispatchConfirm({ action, team, time: now, incident })
    }

    const getActionIcon = (action) => {
        switch (action) {
            case 'Dispatch Quick Reaction Force': return <Siren size={16} />
            case 'Notify guard teams': return <Users size={16} />
            case 'Lock down facility gates': return <Lock size={16} />
            case 'Escalate to command': return <ArrowUpRight size={16} />
            default: return <Radio size={16} />
        }
    }

    const getActionColor = (action) => {
        switch (action) {
            case 'Dispatch Quick Reaction Force': return 'var(--accent-red)'
            case 'Notify guard teams': return 'var(--accent-amber)'
            case 'Lock down facility gates': return 'var(--accent-cyan)'
            case 'Escalate to command': return 'var(--accent-purple)'
            default: return 'var(--accent-blue)'
        }
    }

    return (
        <div>
            <div className="page-header">
                <h2>Incident Management & QRF Dispatch</h2>
                <p>Incident response coordination and Quick Reaction Force deployment</p>
            </div>

            {/* KPIs */}
            <div className="kpi-grid" style={{ marginBottom: 20 }}>
                <div className="kpi-card">
                    <div className="kpi-icon red"><Siren size={22} /></div>
                    <div className="kpi-info">
                        <h3>{incidents.filter(i => i.status === 'Active').length}</h3>
                        <p>Active Incidents</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon amber"><Radio size={22} /></div>
                    <div className="kpi-info">
                        <h3>{incidents.filter(i => i.status === 'Responding').length}</h3>
                        <p>Responding</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon cyan"><Shield size={22} /></div>
                    <div className="kpi-info">
                        <h3>{incidents.filter(i => i.status === 'Investigating').length}</h3>
                        <p>Investigating</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon green"><CheckCircle size={22} /></div>
                    <div className="kpi-info">
                        <h3>{incidents.filter(i => i.status === 'Resolved').length}</h3>
                        <p>Resolved</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="filter-bar">
                {['All', 'Active', 'Responding', 'Investigating', 'Resolved'].map(status => (
                    <button key={status} className={`filter-btn ${filterStatus === status ? 'active' : ''}`} onClick={() => setFilterStatus(status)}>
                        {status}
                    </button>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: selectedIncident ? '1fr 400px' : '1fr', gap: 20 }}>
                {/* Incident Table */}
                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <div className="data-table-wrapper" style={{ maxHeight: 'calc(100vh - 330px)', overflowY: 'auto' }}>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Type</th>
                                    <th>Location</th>
                                    <th>Severity</th>
                                    <th>Timestamp</th>
                                    <th>Status</th>
                                    <th>Team</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(incident => (
                                    <tr
                                        key={incident.id}
                                        onClick={() => setSelectedIncident(incident)}
                                        style={{ background: selectedIncident?.id === incident.id ? 'var(--bg-card-hover)' : undefined }}
                                    >
                                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11, fontWeight: 600, color: 'var(--accent-cyan)' }}>{incident.id}</td>
                                        <td style={{ fontWeight: 600, fontSize: 12 }}>{incident.type}</td>
                                        <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{incident.location}</td>
                                        <td><span className={`badge ${getSeverityClass(incident.severity)}`}>{incident.severity}</span></td>
                                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--text-secondary)' }}>
                                            {new Date(incident.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td><span className={`badge ${getStatusClass(incident.status)}`}>{incident.status}</span></td>
                                        <td style={{ fontSize: 11, color: incident.assignedTeam ? 'var(--accent-green)' : 'var(--text-dim)' }}>
                                            {incident.assignedTeam || '—'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Incident Detail Panel */}
                {selectedIncident && (
                    <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'auto', maxHeight: 'calc(100vh - 280px)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Incident Detail</h3>
                            <button className="modal-close" onClick={() => setSelectedIncident(null)}><X size={18} /></button>
                        </div>

                        <div style={{ marginBottom: 12 }}>
                            <span className={`badge ${getSeverityClass(selectedIncident.severity)}`} style={{ fontSize: 12, padding: '5px 14px' }}>
                                {selectedIncident.severity}
                            </span>
                            <span className={`badge ${getStatusClass(selectedIncident.status)}`} style={{ fontSize: 12, padding: '5px 14px', marginLeft: 8 }}>
                                {selectedIncident.status}
                            </span>
                        </div>

                        <div className="detail-row">
                            <span className="detail-label">Incident ID</span>
                            <span className="detail-value" style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: 'var(--accent-cyan)' }}>{selectedIncident.id}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label">Type</span>
                            <span className="detail-value" style={{ fontSize: 12 }}>{selectedIncident.type}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label"><MapPin size={12} /> Location</span>
                            <span className="detail-value" style={{ fontSize: 12 }}>{selectedIncident.location}</span>
                        </div>
                        <div className="detail-row">
                            <span className="detail-label"><Clock size={12} /> Timestamp</span>
                            <span className="detail-value" style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>
                                {new Date(selectedIncident.timestamp).toLocaleString('en-GB')}
                            </span>
                        </div>

                        {selectedIncident.assignedTeam && (
                            <div className="detail-row">
                                <span className="detail-label">Assigned Team</span>
                                <span className="detail-value" style={{ color: 'var(--accent-green)', fontSize: 12 }}>{selectedIncident.assignedTeam}</span>
                            </div>
                        )}

                        <div style={{ marginTop: 12, padding: 14, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 6, fontWeight: 700, textTransform: 'uppercase' }}>Description</div>
                            <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{selectedIncident.description}</div>
                        </div>

                        {/* Response Actions */}
                        <div style={{ marginTop: 16 }}>
                            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 10, fontWeight: 700, textTransform: 'uppercase' }}>Response Actions</div>
                            <div className="action-buttons">
                                {selectedIncident.recommendedActions.map((action, i) => (
                                    <button key={i} className="action-btn" onClick={() => handleAction(action, selectedIncident)}>
                                        <div className="action-icon" style={{ background: `${getActionColor(action)}15`, color: getActionColor(action) }}>
                                            {getActionIcon(action)}
                                        </div>
                                        {action}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Dispatch Confirmation Modal */}
            {dispatchConfirm && (
                <div className="modal-overlay" onClick={() => setDispatchConfirm(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 480 }}>
                        <div className="modal-header">
                            <h3>Response Dispatched</h3>
                            <button className="modal-close" onClick={() => setDispatchConfirm(null)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <div className="dispatch-confirmation">
                                <div className="check-circle">
                                    <CheckCircle size={32} />
                                </div>
                                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{dispatchConfirm.action}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 20 }}>
                                    Response action has been initiated for {dispatchConfirm.incident.id}
                                </p>
                                <div className="card" style={{ textAlign: 'left', marginBottom: 0 }}>
                                    <div className="detail-row">
                                        <span className="detail-label">Assigned Team</span>
                                        <span className="detail-value" style={{ color: 'var(--accent-green)' }}>{dispatchConfirm.team}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">Time of Assignment</span>
                                        <span className="detail-value" style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>{dispatchConfirm.time}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">Incident</span>
                                        <span className="detail-value" style={{ fontSize: 12 }}>{dispatchConfirm.incident.type}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">Location</span>
                                        <span className="detail-value" style={{ fontSize: 12 }}>{dispatchConfirm.incident.location}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-outline" onClick={() => setDispatchConfirm(null)}>Close</button>
                            <button className="btn btn-primary" onClick={() => setDispatchConfirm(null)}>Confirm & Log</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
