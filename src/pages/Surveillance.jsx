import { useState, useEffect } from 'react'
import { X, AlertTriangle, Eye, MapPin, Clock, Shield, Zap, ChevronDown, ChevronRight, Video, VideoOff, Maximize2, Grid3X3, LayoutGrid, Search, Play, Pause, SkipBack, SkipForward, Move } from 'lucide-react'
import cameras from '../data/cameras.json'
import events from '../data/events.json'

export default function Surveillance() {
    const [selectedCamera, setSelectedCamera] = useState(null)
    const [selectedEvent, setSelectedEvent] = useState(null)
    const [gridLayout, setGridLayout] = useState('3x3') // '2x2', '3x3', '1x1'
    const [expandedGroups, setExpandedGroups] = useState({ 'Zone A': true, 'Zone B': true })
    const [liveTime, setLiveTime] = useState(new Date())

    useEffect(() => {
        const interval = setInterval(() => setLiveTime(new Date()), 1000)
        return () => clearInterval(interval)
    }, [])

    const getRiskColor = (level) => {
        switch (level) {
            case 'Critical': return 'var(--accent-red)'
            case 'High': return 'var(--accent-amber)'
            case 'Medium': return 'var(--accent-blue)'
            case 'Low': return 'var(--accent-green)'
            default: return 'var(--text-secondary)'
        }
    }

    const gridCols = gridLayout === '2x2' ? 2 : gridLayout === '3x3' ? 3 : 1
    const displayCameras = gridLayout === '1x1' && selectedCamera ? [selectedCamera] : cameras

    const cameraGroups = {
        'Entry & Access': cameras.filter(c => ['CAM-001', 'CAM-009'].includes(c.id)),
        'Perimeter': cameras.filter(c => ['CAM-002', 'CAM-010'].includes(c.id)),
        'Industrial': cameras.filter(c => ['CAM-003', 'CAM-005', 'CAM-007'].includes(c.id)),
        'Compound': cameras.filter(c => ['CAM-004', 'CAM-006', 'CAM-008'].includes(c.id)),
    }

    const toggleGroup = (group) => {
        setExpandedGroups(prev => ({ ...prev, [group]: !prev[group] }))
    }

    const formatTimestamp = (date) => {
        return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    }

    return (
        <div style={{ display: 'flex', gap: 0, height: 'calc(100vh - 80px)', margin: '-24px', marginTop: '-24px' }}>

            {/* ===== LEFT CONTROL PANEL ===== */}
            <div style={{
                width: 260, minWidth: 260, background: 'var(--bg-secondary)',
                borderRight: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column',
                overflow: 'hidden',
            }}>
                {/* Camera List Header */}
                <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-dim)', marginBottom: 8 }}>
                        Camera List
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Search size={13} style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                        <input placeholder="Search cameras..." style={{
                            width: '100%', padding: '6px 8px 6px 28px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)',
                            borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 11, fontFamily: 'Inter, sans-serif', outline: 'none',
                        }} />
                    </div>
                </div>

                {/* Camera Tree */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
                    {Object.entries(cameraGroups).map(([group, cams]) => (
                        <div key={group}>
                            <div
                                onClick={() => toggleGroup(group)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 6, padding: '6px 16px',
                                    cursor: 'pointer', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)',
                                    transition: 'color 0.15s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
                                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                            >
                                {expandedGroups[group] ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                                <span>{group}</span>
                                <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text-dim)' }}>{cams.length}</span>
                            </div>
                            {expandedGroups[group] && cams.map(cam => (
                                <div
                                    key={cam.id}
                                    onClick={() => { setSelectedCamera(cam); if (gridLayout === '1x1') setGridLayout('1x1') }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 8, padding: '5px 16px 5px 34px',
                                        cursor: 'pointer', fontSize: 11, transition: 'background 0.15s',
                                        background: selectedCamera?.id === cam.id ? 'var(--accent-cyan-dim)' : 'transparent',
                                        color: selectedCamera?.id === cam.id ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                                    }}
                                    onMouseEnter={e => { if (selectedCamera?.id !== cam.id) e.currentTarget.style.background = 'var(--bg-tertiary)' }}
                                    onMouseLeave={e => { if (selectedCamera?.id !== cam.id) e.currentTarget.style.background = 'transparent' }}
                                >
                                    <div style={{
                                        width: 6, height: 6, borderRadius: '50%', flexShrink: 0,
                                        background: cam.status === 'online' ? 'var(--accent-green)' : cam.status === 'offline' ? 'var(--accent-red)' : 'var(--accent-amber)',
                                        boxShadow: cam.status === 'online' ? '0 0 6px var(--accent-green)' : 'none',
                                    }} />
                                    <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cam.name}</span>
                                    <span style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'JetBrains Mono' }}>{cam.id.replace('CAM-', '')}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Playback Controls */}
                <div style={{ borderTop: '1px solid var(--border-subtle)', padding: '12px 16px' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-dim)', marginBottom: 10 }}>
                        Playback Control
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                        {[SkipBack, Play, Pause, SkipForward].map((Icon, i) => (
                            <button key={i} style={{
                                width: 30, height: 30, borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)',
                                background: 'var(--bg-tertiary)', color: 'var(--text-secondary)', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-cyan)'; e.currentTarget.style.color = 'var(--accent-cyan)' }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.color = 'var(--text-secondary)' }}
                            >
                                <Icon size={13} />
                            </button>
                        ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 10, color: 'var(--text-dim)' }}>
                        <span>Speed: x1.0</span>
                        <span style={{ fontFamily: 'JetBrains Mono' }}>LIVE</span>
                    </div>
                </div>

                {/* PTZ Control */}
                <div style={{ borderTop: '1px solid var(--border-subtle)', padding: '12px 16px' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-dim)', marginBottom: 8 }}>
                        PTZ Control
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, width: 96, margin: '0 auto' }}>
                        {['↖', '↑', '↗', '←', '•', '→', '↙', '↓', '↘'].map((dir, i) => (
                            <button key={i} style={{
                                width: 30, height: 30, borderRadius: 4, border: '1px solid var(--border-subtle)',
                                background: i === 4 ? 'var(--accent-cyan-dim)' : 'var(--bg-tertiary)',
                                color: i === 4 ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                                cursor: 'pointer', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>{dir}</button>
                        ))}
                    </div>
                </div>

                {/* Live Events Log */}
                <div style={{ borderTop: '1px solid var(--border-subtle)', flex: 1, minHeight: 180, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '10px 16px 6px', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-dim)' }}>
                        Live Events
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto', padding: '0 8px 8px' }}>
                        {events.slice(0, 12).map(event => (
                            <div
                                key={event.id}
                                onClick={() => setSelectedEvent(event)}
                                style={{
                                    display: 'flex', gap: 6, padding: '5px 8px', fontSize: 10, cursor: 'pointer',
                                    borderRadius: 4, transition: 'background 0.15s', alignItems: 'flex-start',
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-tertiary)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                                <div style={{
                                    width: 5, height: 5, borderRadius: '50%', marginTop: 4, flexShrink: 0,
                                    background: getRiskColor(event.riskLevel),
                                }} />
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {event.type}
                                        </span>
                                        <span style={{ fontFamily: 'JetBrains Mono', color: 'var(--text-dim)', fontSize: 9, flexShrink: 0 }}>
                                            {new Date(event.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <div style={{ color: 'var(--text-dim)', fontSize: 9, marginTop: 1 }}>
                                        {event.camera} • {event.location}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ===== MAIN CAMERA GRID ===== */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#000', overflow: 'hidden' }}>
                {/* Grid Controls Bar */}
                <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '6px 12px', background: 'rgba(17,24,39,0.95)', borderBottom: '1px solid var(--border-subtle)',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>
                            {displayCameras.length} Camera{displayCameras.length !== 1 ? 's' : ''}
                        </span>
                        <div style={{ width: 1, height: 16, background: 'var(--border-subtle)' }} />
                        <div style={{ display: 'flex', gap: 2 }}>
                            {[
                                { layout: '1x1', icon: <Maximize2 size={13} />, label: '1×1' },
                                { layout: '2x2', icon: <LayoutGrid size={13} />, label: '2×2' },
                                { layout: '3x3', icon: <Grid3X3 size={13} />, label: '3×3' },
                            ].map(opt => (
                                <button
                                    key={opt.layout}
                                    onClick={() => setGridLayout(opt.layout)}
                                    style={{
                                        padding: '4px 10px', borderRadius: 4, border: '1px solid',
                                        borderColor: gridLayout === opt.layout ? 'var(--accent-cyan)' : 'var(--border-subtle)',
                                        background: gridLayout === opt.layout ? 'var(--accent-cyan-dim)' : 'transparent',
                                        color: gridLayout === opt.layout ? 'var(--accent-cyan)' : 'var(--text-dim)',
                                        cursor: 'pointer', fontSize: 10, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4,
                                        fontFamily: 'Inter, sans-serif',
                                    }}
                                >
                                    {opt.icon} {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 4, padding: '3px 8px',
                            background: 'rgba(255,23,68,0.15)', borderRadius: 4,
                        }}>
                            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-red)', animation: 'pulse-red 2s infinite' }} />
                            <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent-red)', fontFamily: 'JetBrains Mono' }}>REC</span>
                        </div>
                        <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono', color: 'var(--text-dim)' }}>
                            Session: {formatTimestamp(liveTime)}
                        </span>
                    </div>
                </div>

                {/* Camera Grid */}
                <div style={{
                    flex: 1, display: 'grid',
                    gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
                    gridAutoRows: '1fr',
                    gap: 2, padding: 2, overflow: 'hidden',
                }}>
                    {displayCameras.map(cam => (
                        <div
                            key={cam.id}
                            onClick={() => { setSelectedCamera(cam); setGridLayout('1x1') }}
                            onDoubleClick={() => setGridLayout('3x3')}
                            style={{
                                position: 'relative', overflow: 'hidden', cursor: 'pointer',
                                border: selectedCamera?.id === cam.id && gridLayout !== '1x1' ? '1px solid var(--accent-cyan)' : '1px solid rgba(255,255,255,0.05)',
                                transition: 'border-color 0.2s',
                            }}
                        >
                            <video
                                src={cam.video} autoPlay loop muted playsInline
                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />

                            {/* Top overlay - Camera name & LIVE badge */}
                            <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0,
                                padding: '6px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                                background: 'linear-gradient(rgba(0,0,0,0.7), transparent)',
                            }}>
                                <div>
                                    <div style={{ fontSize: gridCols === 1 ? 13 : 10, fontWeight: 700, color: 'white', textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
                                        {cam.id.replace('CAM-', 'CAMERA ')} {cam.name.toUpperCase().substring(0, 12)}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    {cam.status === 'online' && (
                                        <div style={{
                                            display: 'flex', alignItems: 'center', gap: 3, padding: '1px 6px',
                                            background: 'rgba(255,23,68,0.8)', borderRadius: 2, animation: 'pulse-red 2s infinite',
                                        }}>
                                            <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'white' }} />
                                            <span style={{ fontSize: 8, fontWeight: 800, color: 'white' }}>LIVE</span>
                                        </div>
                                    )}
                                    {cam.status === 'offline' && (
                                        <div style={{ padding: '1px 6px', background: 'rgba(255,23,68,0.6)', borderRadius: 2 }}>
                                            <span style={{ fontSize: 8, fontWeight: 700, color: 'white' }}>OFFLINE</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right overlay — Camera specs */}
                            {gridCols <= 2 && (
                                <div style={{
                                    position: 'absolute', top: 28, right: 8,
                                    display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-end',
                                }}>
                                    {['ISO 600', cam.id === 'CAM-001' ? 'ND 1' : 'ND 0', 'F 5.6', gridCols === 1 ? '1080p' : '720p'].map((spec, i) => (
                                        <span key={i} style={{
                                            fontSize: 8, fontFamily: 'JetBrains Mono', color: 'rgba(255,255,255,0.5)',
                                            background: 'rgba(0,0,0,0.4)', padding: '1px 4px', borderRadius: 2,
                                        }}>{spec}</span>
                                    ))}
                                </div>
                            )}

                            {/* Bottom overlay - timestamp & camera info */}
                            <div style={{
                                position: 'absolute', bottom: 0, left: 0, right: 0,
                                padding: '6px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                                background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <span style={{
                                        fontSize: 9, fontFamily: 'JetBrains Mono', color: 'rgba(255,255,255,0.6)',
                                        background: 'rgba(0,0,0,0.5)', padding: '1px 5px', borderRadius: 2,
                                    }}>
                                        Time: {formatTimestamp(liveTime)}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', gap: 4 }}>
                                    <span style={{
                                        fontSize: 8, color: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono',
                                        background: 'rgba(0,0,0,0.4)', padding: '1px 4px', borderRadius: 2,
                                    }}>
                                        {cam.zone}
                                    </span>
                                    <span style={{
                                        fontSize: 8, fontFamily: 'JetBrains Mono', padding: '1px 4px', borderRadius: 2,
                                        background: cam.status === 'online' ? 'rgba(0,230,118,0.2)' : 'rgba(255,23,68,0.2)',
                                        color: cam.status === 'online' ? 'var(--accent-green)' : 'var(--accent-red)',
                                    }}>
                                        {cam.status === 'online' ? '● CONN' : '● DISC'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ===== EVENT PLAYBACK MODAL ===== */}
            {selectedEvent && (
                <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
                    <div className="modal wide" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>🎬 Event Playback — {selectedEvent.id}</h3>
                            <button className="modal-close" onClick={() => setSelectedEvent(null)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20 }}>
                                <div>
                                    <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-subtle)', marginBottom: 12 }}>
                                        <video src={selectedEvent.video} controls autoPlay muted style={{ width: '100%', display: 'block' }} />
                                    </div>
                                    <div style={{ padding: 14, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                                        <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase' }}>AI Analysis</div>
                                        <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{selectedEvent.description}</div>
                                    </div>
                                </div>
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
