import { useState, useEffect, useRef } from 'react'
import { Bell, Wifi, X, AlertTriangle, Shield, Camera, Car, Users, MapPin, Clock } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import events from '../../data/events.json'
import incidents from '../../data/incidents.json'

const pageTitles = {
    '/': 'Unified Security Command Centre',
    '/surveillance': 'AI Surveillance Monitoring',
    '/perimeter': 'Digital Fence & Perimeter Map',
    '/guards': 'Guard Intelligence & Monitoring',
    '/vehicles': 'Vehicle & Access Monitoring',
    '/threats': 'Threat Intelligence Feed',
    '/incidents': 'Incident Management & QRF Dispatch',
}

const notifications = [
    { id: 1, type: 'critical', icon: <AlertTriangle size={14} />, title: 'Perimeter Breach Detected', desc: 'East Perimeter — Sector B4', time: '2 min ago', link: '/incidents' },
    { id: 2, type: 'critical', icon: <Shield size={14} />, title: 'Unauthorized Entry — Zone D', desc: 'Restricted Compound access attempt', time: '5 min ago', link: '/surveillance' },
    { id: 3, type: 'high', icon: <Camera size={14} />, title: 'Camera Obstruction — CAM-005', desc: 'Production Facility lens obscured', time: '8 min ago', link: '/surveillance' },
    { id: 4, type: 'high', icon: <Car size={14} />, title: 'Unauthorized Vehicle at Main Gate', desc: 'Plate KDA 112C — Unknown driver', time: '12 min ago', link: '/vehicles' },
    { id: 5, type: 'medium', icon: <Users size={14} />, title: 'Guard Discipline Alert', desc: 'Ali Mahmoud — Left assigned post', time: '18 min ago', link: '/guards' },
    { id: 6, type: 'critical', icon: <AlertTriangle size={14} />, title: 'Drone Intrusion Detected', desc: 'Airspace overhead — Camera equipped', time: '22 min ago', link: '/incidents' },
    { id: 7, type: 'high', icon: <MapPin size={14} />, title: 'Suspicious Group — East Fence', desc: '4 individuals, unusual movement pattern', time: '25 min ago', link: '/perimeter' },
]

export default function Topbar() {
    const location = useLocation()
    const navigate = useNavigate()
    const [time, setTime] = useState(new Date())
    const [showNotifications, setShowNotifications] = useState(false)
    const [readIds, setReadIds] = useState([])
    const panelRef = useRef(null)

    useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 1000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                setShowNotifications(false)
            }
        }
        if (showNotifications) {
            document.addEventListener('mousedown', handleClickOutside)
        }
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [showNotifications])

    const title = pageTitles[location.pathname] || 'Digital Eye'
    const unreadCount = notifications.length - readIds.length

    const handleNotifClick = (notif) => {
        setReadIds(prev => prev.includes(notif.id) ? prev : [...prev, notif.id])
        setShowNotifications(false)
        navigate(notif.link)
    }

    const markAllRead = () => {
        setReadIds(notifications.map(n => n.id))
    }

    const getTypeColor = (type) => {
        switch (type) {
            case 'critical': return 'var(--accent-red)'
            case 'high': return 'var(--accent-amber)'
            case 'medium': return 'var(--accent-blue)'
            default: return 'var(--text-secondary)'
        }
    }

    return (
        <header className="topbar">
            <div className="topbar-left">
                <h1>{title}</h1>
            </div>
            <div className="topbar-right">
                <div className="threat-badge critical">
                    <AlertDot />
                    THREATCON: BRAVO
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent-green)', fontSize: 12, fontWeight: 600 }}>
                    <Wifi size={14} />
                    ONLINE
                </div>
                <div className="system-clock">
                    {time.toLocaleTimeString('en-GB', { hour12: false })}
                </div>
                <div style={{ position: 'relative' }} ref={panelRef}>
                    <div
                        className="notification-bell"
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && <span className="badge-count">{unreadCount}</span>}
                    </div>

                    {showNotifications && (
                        <div style={{
                            position: 'fixed',
                            top: 'var(--topbar-height)',
                            right: 24,
                            width: 380,
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                            zIndex: 9999,
                            animation: 'slideUp 0.2s ease',
                            overflow: 'hidden',
                        }}>
                            {/* Header */}
                            <div style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: '14px 18px', borderBottom: '1px solid var(--border-subtle)',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <span style={{ fontSize: 14, fontWeight: 700 }}>Notifications</span>
                                    {unreadCount > 0 && (
                                        <span style={{
                                            background: 'var(--accent-red)', color: 'white', fontSize: 10,
                                            fontWeight: 700, padding: '1px 7px', borderRadius: 10,
                                        }}>{unreadCount}</span>
                                    )}
                                </div>
                                <button
                                    onClick={markAllRead}
                                    style={{
                                        background: 'none', border: 'none', color: 'var(--accent-cyan)',
                                        fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                                    }}
                                >Mark all read</button>
                            </div>

                            {/* Notification List */}
                            <div style={{ maxHeight: 400, overflowY: 'auto' }}>
                                {notifications.map(notif => {
                                    const isRead = readIds.includes(notif.id)
                                    return (
                                        <div
                                            key={notif.id}
                                            onClick={() => handleNotifClick(notif)}
                                            style={{
                                                display: 'flex', gap: 12, padding: '12px 18px',
                                                cursor: 'pointer', transition: 'background 0.15s',
                                                background: isRead ? 'transparent' : 'rgba(0, 229, 255, 0.03)',
                                                borderBottom: '1px solid var(--border-subtle)',
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                                            onMouseLeave={e => e.currentTarget.style.background = isRead ? 'transparent' : 'rgba(0, 229, 255, 0.03)'}
                                        >
                                            {/* Icon */}
                                            <div style={{
                                                width: 32, height: 32, minWidth: 32, borderRadius: 8,
                                                background: `${getTypeColor(notif.type)}15`,
                                                color: getTypeColor(notif.type),
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                marginTop: 2,
                                            }}>
                                                {notif.icon}
                                            </div>
                                            {/* Content */}
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <div style={{
                                                    fontSize: 12, fontWeight: isRead ? 500 : 700,
                                                    color: isRead ? 'var(--text-secondary)' : 'var(--text-primary)',
                                                    marginBottom: 2,
                                                }}>{notif.title}</div>
                                                <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{notif.desc}</div>
                                            </div>
                                            {/* Time + unread dot */}
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flexShrink: 0 }}>
                                                <span style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'JetBrains Mono', whiteSpace: 'nowrap' }}>
                                                    {notif.time}
                                                </span>
                                                {!isRead && (
                                                    <span style={{
                                                        width: 7, height: 7, borderRadius: '50%',
                                                        background: 'var(--accent-cyan)',
                                                    }} />
                                                )}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}

function AlertDot() {
    return (
        <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: 'var(--accent-red)',
            display: 'inline-block',
            animation: 'pulse-red 2s infinite'
        }} />
    )
}
