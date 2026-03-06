import { useState } from 'react'
import { AlertTriangle, MapPin, Clock, Shield, ChevronDown, ChevronUp } from 'lucide-react'
import threats from '../data/threats.json'

export default function ThreatIntel() {
    const [filterLevel, setFilterLevel] = useState('All')
    const [expandedId, setExpandedId] = useState(null)

    const filtered = filterLevel === 'All' ? threats : threats.filter(t => t.riskLevel === filterLevel)

    const getRiskColor = (level) => {
        switch (level) {
            case 'Critical': return 'var(--accent-red)'
            case 'High': return 'var(--accent-amber)'
            case 'Medium': return 'var(--accent-blue)'
            case 'Low': return 'var(--accent-green)'
            default: return 'var(--text-secondary)'
        }
    }

    const getClassIcon = (classification) => {
        switch (true) {
            case classification.includes('Unrest') || classification.includes('Protest'): return '🪧'
            case classification.includes('Kidnapping') || classification.includes('Criminal') || classification.includes('Gang'): return '🔫'
            case classification.includes('Road') || classification.includes('Traffic'): return '🚧'
            case classification.includes('Flood') || classification.includes('Landslide') || classification.includes('Environmental'): return '🌊'
            case classification.includes('Drone'): return '🛸'
            case classification.includes('Cyber'): return '💻'
            case classification.includes('Vehicle-Borne') || classification.includes('Explosive') || classification.includes('Terrorism'): return '💣'
            case classification.includes('Political') || classification.includes('Armed'): return '⚔️'
            case classification.includes('Fire'): return '🔥'
            case classification.includes('Power') || classification.includes('Communications') || classification.includes('Supply'): return '⚡'
            case classification.includes('Insider') || classification.includes('Espionage'): return '🕵️'
            case classification.includes('Medical'): return '🏥'
            case classification.includes('Maritime'): return '🚢'
            case classification.includes('Social Media'): return '📱'
            case classification.includes('Surveillance'): return '👁️'
            case classification.includes('VIP') || classification.includes('Airport'): return '✈️'
            case classification.includes('Militia'): return '🎯'
            default: return '⚠️'
        }
    }

    const criticalCount = threats.filter(t => t.riskLevel === 'Critical').length
    const highCount = threats.filter(t => t.riskLevel === 'High').length

    return (
        <div>
            <div className="page-header">
                <h2>Threat Intelligence Feed</h2>
                <p>External risk signals, intelligence analysis, and security posture recommendations</p>
            </div>

            {/* KPIs */}
            <div className="kpi-grid" style={{ marginBottom: 20 }}>
                <div className="kpi-card">
                    <div className="kpi-icon red"><AlertTriangle size={22} /></div>
                    <div className="kpi-info">
                        <h3>{criticalCount}</h3>
                        <p>Critical Threats</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon amber"><Shield size={22} /></div>
                    <div className="kpi-info">
                        <h3>{highCount}</h3>
                        <p>High Threats</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon cyan"><MapPin size={22} /></div>
                    <div className="kpi-info">
                        <h3>{threats.length}</h3>
                        <p>Total Alerts</p>
                    </div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-icon purple"><Clock size={22} /></div>
                    <div className="kpi-info">
                        <h3 style={{ fontSize: 16, color: 'var(--accent-red)' }}>BRAVO</h3>
                        <p>Security Posture</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="filter-bar">
                {['All', 'Critical', 'High', 'Medium', 'Low'].map(level => (
                    <button key={level} className={`filter-btn ${filterLevel === level ? 'active' : ''}`} onClick={() => setFilterLevel(level)}>
                        {level} {level !== 'All' && `(${threats.filter(t => t.riskLevel === level).length})`}
                    </button>
                ))}
            </div>

            {/* Threat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: 14 }}>
                {filtered.map(threat => {
                    const isExpanded = expandedId === threat.id
                    return (
                        <div key={threat.id} className="threat-card" onClick={() => setExpandedId(isExpanded ? null : threat.id)}>
                            <div className="threat-card-header">
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <span style={{ fontSize: 20 }}>{getClassIcon(threat.classification)}</span>
                                    <div>
                                        <div className="threat-card-title">{threat.classification}</div>
                                        <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>
                                            <MapPin size={10} style={{ display: 'inline', verticalAlign: 'middle' }} /> {threat.location}
                                        </div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <span className={`badge ${threat.riskLevel.toLowerCase()}`}>{threat.riskLevel}</span>
                                    {isExpanded ? <ChevronUp size={16} style={{ color: 'var(--text-dim)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-dim)' }} />}
                                </div>
                            </div>

                            <div className="threat-card-body" style={{ WebkitLineClamp: isExpanded ? 'unset' : 2, display: isExpanded ? 'block' : '-webkit-box', WebkitBoxOrient: 'vertical', overflow: isExpanded ? 'visible' : 'hidden' }}>
                                {threat.description}
                            </div>

                            {isExpanded && (
                                <div style={{ marginBottom: 12, padding: 14, background: 'var(--accent-cyan-dim)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,229,255,0.2)' }}>
                                    <div style={{ fontSize: 10, color: 'var(--accent-cyan)', marginBottom: 6, fontWeight: 700, textTransform: 'uppercase' }}>Suggested Security Posture</div>
                                    <div style={{ fontSize: 12, lineHeight: 1.5 }}>{threat.suggestedPosture}</div>
                                </div>
                            )}

                            <div className="threat-card-footer">
                                <span><Clock size={10} /> {new Date(threat.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
                                <span style={{ fontSize: 10, color: getRiskColor(threat.riskLevel), fontWeight: 600 }}>{threat.source}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
