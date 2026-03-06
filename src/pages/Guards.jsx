import { useState } from 'react'
import { X, User, Shield, Clock, AlertTriangle, MapPin, Award, FileText } from 'lucide-react'
import guards from '../data/guards.json'

export default function Guards() {
    const [selectedGuard, setSelectedGuard] = useState(null)
    const [filterStatus, setFilterStatus] = useState('All')

    const filteredGuards = filterStatus === 'All' ? guards : guards.filter(g => g.status === filterStatus)

    const getStatusClass = (status) => {
        switch (status) {
            case 'On Duty': return 'on-duty'
            case 'Off Duty': return 'off-duty'
            case 'Alert': return 'alert'
            default: return ''
        }
    }

    const getRiskColor = (score) => {
        if (score >= 50) return 'var(--accent-red)'
        if (score >= 25) return 'var(--accent-amber)'
        return 'var(--accent-green)'
    }

    const disciplineAlerts = [
        { guard: 'Michael Odhiambo', type: 'Sleeping on Duty', post: 'Warehouse Block C', time: '10:00' },
        { guard: 'Ali Mahmoud', type: 'Left Assigned Post', post: 'Loading Dock', time: '12:30' },
        { guard: 'Fatma Hassan', type: 'Missed Patrol Checkpoint', post: 'Admin Building', time: '11:40' },
        { guard: 'James Okoye', type: 'Patrol Route Deviation', post: 'Warehouse Block C', time: '13:50' },
        { guard: 'Ali Mahmoud', type: 'Late Attendance', post: 'Loading Dock', time: '06:15' },
    ]

    return (
        <div>
            <div className="page-header">
                <h2>Guard Intelligence & Monitoring</h2>
                <p>Guard Electronic Monitoring System (GEMS) — Personnel tracking and discipline analytics</p>
            </div>

            {/* KPI Row */}
            <div className="kpi-grid" style={{ marginBottom: 20 }}>
                <div className="kpi-card">
                    <div className="kpi-icon green"><User size={22} /></div>
                    <div className="kpi-info">
                        <h3>{guards.filter(g => g.status === 'On Duty').length}</h3>
                        <p>On Duty</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon cyan"><Shield size={22} /></div>
                    <div className="kpi-info">
                        <h3>{guards.filter(g => g.status === 'Off Duty').length}</h3>
                        <p>Off Duty</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon red"><AlertTriangle size={22} /></div>
                    <div className="kpi-info">
                        <h3>{guards.filter(g => g.status === 'Alert').length}</h3>
                        <p>Alert Status</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon amber"><FileText size={22} /></div>
                    <div className="kpi-info">
                        <h3>{disciplineAlerts.length}</h3>
                        <p>Discipline Alerts</p>
                    </div>
                </div>
            </div>

            <div className="grid-2-1">
                {/* Guard Table */}
                <div>
                    <div className="section-header">
                        <h3>Personnel Roster</h3>
                        <span className="count">{filteredGuards.length} guards</span>
                    </div>
                    <div className="filter-bar">
                        {['All', 'On Duty', 'Off Duty', 'Alert'].map(status => (
                            <button key={status} className={`filter-btn ${filterStatus === status ? 'active' : ''}`} onClick={() => setFilterStatus(status)}>
                                {status}
                            </button>
                        ))}
                    </div>
                    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                        <div className="data-table-wrapper" style={{ maxHeight: 'calc(100vh - 370px)', overflowY: 'auto' }}>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Post</th>
                                        <th>Status</th>
                                        <th>Last Activity</th>
                                        <th>Risk</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredGuards.map(guard => (
                                        <tr key={guard.id} onClick={() => setSelectedGuard(guard)}>
                                            <td style={{ fontWeight: 600 }}>{guard.name}</td>
                                            <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{guard.post}</td>
                                            <td><span className={`badge ${getStatusClass(guard.status)}`}>{guard.status}</span></td>
                                            <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--text-secondary)' }}>
                                                {new Date(guard.lastActivity).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                                            </td>
                                            <td>
                                                <div className="risk-meter">
                                                    <div className="meter-bar" style={{ width: 50 }}>
                                                        <div className="meter-fill" style={{ width: `${guard.riskScore}%`, background: getRiskColor(guard.riskScore) }} />
                                                    </div>
                                                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, fontWeight: 600, color: getRiskColor(guard.riskScore) }}>{guard.riskScore}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Discipline Alerts */}
                <div>
                    <div className="section-header">
                        <h3>⚠️ Discipline Alerts</h3>
                        <span className="count">{disciplineAlerts.length} alerts</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {disciplineAlerts.map((alert, i) => (
                            <div key={i} className="card" style={{ padding: 14 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-amber)' }}>{alert.type}</div>
                                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-dim)' }}>{alert.time}</span>
                                </div>
                                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{alert.guard}</span> — {alert.post}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Guard Profile Panel */}
            {selectedGuard && (
                <>
                    <div className="side-panel-overlay" onClick={() => setSelectedGuard(null)} />
                    <div className="side-panel">
                        <div className="side-panel-header">
                            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Guard Profile</h3>
                            <button className="modal-close" onClick={() => setSelectedGuard(null)}><X size={18} /></button>
                        </div>
                        <div className="side-panel-body">
                            {/* Name & Status */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
                                <div style={{
                                    width: 56, height: 56, borderRadius: '50%',
                                    background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 22, fontWeight: 800, color: 'var(--bg-primary)'
                                }}>
                                    {selectedGuard.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <div style={{ fontSize: 18, fontWeight: 700 }}>{selectedGuard.name}</div>
                                    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                                        <span className={`badge ${getStatusClass(selectedGuard.status)}`}>{selectedGuard.status}</span>
                                        <span className="badge" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>{selectedGuard.id}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="guard-profile-section">
                                <h4>Assignment Details</h4>
                                <div className="detail-row">
                                    <span className="detail-label"><MapPin size={12} /> Assigned Post</span>
                                    <span className="detail-value">{selectedGuard.post}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label"><Clock size={12} /> Last Activity</span>
                                    <span className="detail-value" style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>
                                        {new Date(selectedGuard.lastActivity).toLocaleString('en-GB')}
                                    </span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label"><Award size={12} /> Experience</span>
                                    <span className="detail-value">{selectedGuard.experience}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label"><FileText size={12} /> Recent Incidents</span>
                                    <span className="detail-value" style={{ color: selectedGuard.recentIncidents > 0 ? 'var(--accent-amber)' : 'var(--accent-green)' }}>
                                        {selectedGuard.recentIncidents}
                                    </span>
                                </div>
                            </div>

                            {/* AI Risk Score */}
                            <div className="guard-profile-section">
                                <h4>AI Risk Assessment</h4>
                                <div style={{ padding: 16, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                                    <div style={{
                                        fontSize: 48, fontWeight: 800, fontFamily: 'JetBrains Mono',
                                        color: getRiskColor(selectedGuard.riskScore), lineHeight: 1
                                    }}>
                                        {selectedGuard.riskScore}
                                    </div>
                                    <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 4, textTransform: 'uppercase', fontWeight: 600 }}>Risk Score</div>
                                    <div style={{ marginTop: 10, height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
                                        <div style={{ width: `${selectedGuard.riskScore}%`, height: '100%', background: getRiskColor(selectedGuard.riskScore), borderRadius: 3, transition: 'width 0.5s' }} />
                                    </div>
                                </div>
                            </div>

                            {/* Certifications */}
                            <div className="guard-profile-section">
                                <h4>Training & Certifications</h4>
                                <div className="cert-tags">
                                    {selectedGuard.certifications.map((cert, i) => (
                                        <span key={i} className="cert-tag">{cert}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Bio */}
                            <div className="guard-profile-section">
                                <h4>Profile Summary</h4>
                                <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                                    {selectedGuard.bio}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
