import { useState } from 'react'
import { Car, AlertTriangle, Clock, MapPin, ArrowRight, CheckCircle, ChevronRight, Search } from 'lucide-react'
import vehicles from '../data/vehicles.json'

export default function Vehicles() {
    const [selectedVehicle, setSelectedVehicle] = useState(null)
    const [filterAuth, setFilterAuth] = useState('All')
    const [searchTerm, setSearchTerm] = useState('')

    const filtered = vehicles.filter(v => {
        const matchesAuth = filterAuth === 'All' || v.authorization === filterAuth
        const matchesSearch = !searchTerm || v.plate.toLowerCase().includes(searchTerm.toLowerCase()) || v.driver.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesAuth && matchesSearch
    })

    const unauthorizedCount = vehicles.filter(v => v.authorization === 'Unauthorized').length
    const flaggedCount = vehicles.filter(v => v.authorization === 'Flagged').length

    const getAuthClass = (auth) => {
        switch (auth) {
            case 'Authorized': return 'authorized'
            case 'Unauthorized': return 'unauthorized'
            case 'Flagged': return 'flagged'
            default: return ''
        }
    }

    const accessAlerts = vehicles.filter(v => v.authorization === 'Unauthorized' || v.authorization === 'Flagged').slice(0, 6)

    return (
        <div>
            <div className="page-header">
                <h2>Vehicle & Access Monitoring</h2>
                <p>ANPR scanning, access control, and compound vehicle tracking</p>
            </div>

            {/* KPIs */}
            <div className="kpi-grid" style={{ marginBottom: 20 }}>
                <div className="kpi-card">
                    <div className="kpi-icon cyan"><Car size={22} /></div>
                    <div className="kpi-info">
                        <h3>{vehicles.length}</h3>
                        <p>Total Entries</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon green"><CheckCircle size={22} /></div>
                    <div className="kpi-info">
                        <h3>{vehicles.filter(v => v.authorization === 'Authorized').length}</h3>
                        <p>Authorized</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon red"><AlertTriangle size={22} /></div>
                    <div className="kpi-info">
                        <h3>{unauthorizedCount}</h3>
                        <p>Unauthorized</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon amber"><Clock size={22} /></div>
                    <div className="kpi-info">
                        <h3>{flaggedCount}</h3>
                        <p>Flagged</p>
                    </div>
                </div>
            </div>

            <div className="grid-2-1">
                <div>
                    {/* Search & Filters */}
                    <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                            <input
                                type="text"
                                placeholder="Search plate number or driver..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                style={{
                                    width: '100%', padding: '8px 12px 8px 36px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                                    borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 13, fontFamily: 'Inter, sans-serif', outline: 'none'
                                }}
                            />
                        </div>
                        <div className="filter-bar" style={{ marginBottom: 0 }}>
                            {['All', 'Authorized', 'Unauthorized', 'Flagged'].map(auth => (
                                <button key={auth} className={`filter-btn ${filterAuth === auth ? 'active' : ''}`} onClick={() => setFilterAuth(auth)}>
                                    {auth}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Vehicle Table */}
                    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                        <div className="data-table-wrapper" style={{ maxHeight: 'calc(100vh - 370px)', overflowY: 'auto' }}>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Plate</th>
                                        <th>Driver</th>
                                        <th>Type</th>
                                        <th>Entry Time</th>
                                        <th>Purpose</th>
                                        <th>Auth Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.slice(0, 50).map(vehicle => (
                                        <tr key={vehicle.id} onClick={() => setSelectedVehicle(vehicle)}>
                                            <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 600, fontSize: 12 }}>{vehicle.plate}</td>
                                            <td style={{ fontSize: 12 }}>{vehicle.driver}</td>
                                            <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{vehicle.type}</td>
                                            <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--text-secondary)' }}>
                                                {new Date(vehicle.entryTime).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                                            </td>
                                            <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{vehicle.purpose}</td>
                                            <td><span className={`badge ${getAuthClass(vehicle.authorization)}`}>{vehicle.authorization}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column - Alerts + Timeline */}
                <div>
                    <div className="section-header">
                        <h3>🚨 Access Alerts</h3>
                        <span className="count">{accessAlerts.length}</span>
                    </div>
                    <div className="access-alerts" style={{ marginBottom: 24 }}>
                        {accessAlerts.map(vehicle => (
                            <div key={vehicle.id} className="access-alert-card" onClick={() => setSelectedVehicle(vehicle)} style={{ cursor: 'pointer' }}>
                                <div className={`alert-dot ${vehicle.authorization === 'Unauthorized' ? 'red' : 'amber'}`} />
                                <div className="alert-text">
                                    <h4>{vehicle.authorization === 'Unauthorized' ? 'Unauthorized Vehicle' : vehicle.purpose}</h4>
                                    <p>{vehicle.plate} • {vehicle.driver} • {vehicle.type}</p>
                                </div>
                                <ChevronRight size={16} style={{ color: 'var(--text-dim)' }} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Vehicle Detail Modal */}
            {selectedVehicle && (
                <div className="modal-overlay" onClick={() => setSelectedVehicle(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Vehicle Detail — {selectedVehicle.plate}</h3>
                            <button className="modal-close" onClick={() => setSelectedVehicle(null)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <div style={{ marginBottom: 16 }}>
                                <span className={`badge ${getAuthClass(selectedVehicle.authorization)}`} style={{ fontSize: 13, padding: '5px 14px' }}>
                                    {selectedVehicle.authorization}
                                </span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">License Plate</span>
                                <span className="detail-value" style={{ fontFamily: 'JetBrains Mono' }}>{selectedVehicle.plate}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Driver</span>
                                <span className="detail-value">{selectedVehicle.driver}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Vehicle Type</span>
                                <span className="detail-value">{selectedVehicle.type}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Entry Time</span>
                                <span className="detail-value" style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>
                                    {new Date(selectedVehicle.entryTime).toLocaleString('en-GB')}
                                </span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Exit Time</span>
                                <span className="detail-value" style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>
                                    {selectedVehicle.exitTime ? new Date(selectedVehicle.exitTime).toLocaleString('en-GB') : '— Still on site —'}
                                </span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Purpose</span>
                                <span className="detail-value">{selectedVehicle.purpose}</span>
                            </div>

                            {/* Movement Timeline */}
                            <div style={{ marginTop: 20 }}>
                                <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 12, fontWeight: 700, textTransform: 'uppercase' }}>
                                    Movement Timeline
                                </div>
                                <div className="movement-timeline">
                                    {selectedVehicle.movement.map((step, i) => (
                                        <div key={i} className="timeline-step">
                                            <div className="timeline-node">
                                                <div className={`timeline-dot ${i === selectedVehicle.movement.length - 1 ? 'active' : 'completed'}`}>
                                                    {i === selectedVehicle.movement.length - 1 ? <MapPin size={14} /> : <CheckCircle size={14} />}
                                                </div>
                                                <span className="timeline-label">{step}</span>
                                            </div>
                                            {i < selectedVehicle.movement.length - 1 && (
                                                <div className="timeline-connector completed" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
