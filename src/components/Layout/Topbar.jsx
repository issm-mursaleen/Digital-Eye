import { useState, useEffect } from 'react'
import { Bell, Wifi } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const pageTitles = {
    '/': 'Unified Security Command Centre',
    '/surveillance': 'AI Surveillance Monitoring',
    '/perimeter': 'Digital Fence & Perimeter Map',
    '/guards': 'Guard Intelligence & Monitoring',
    '/vehicles': 'Vehicle & Access Monitoring',
    '/threats': 'Threat Intelligence Feed',
    '/incidents': 'Incident Management & QRF Dispatch',
}

export default function Topbar() {
    const location = useLocation()
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 1000)
        return () => clearInterval(interval)
    }, [])

    const title = pageTitles[location.pathname] || 'Digital Eye'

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
                <div className="notification-bell">
                    <Bell size={20} />
                    <span className="badge-count">7</span>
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
