import { NavLink } from 'react-router-dom'
import {
    LayoutDashboard,
    Camera,
    Map,
    Shield,
    Car,
    AlertTriangle,
    Siren
} from 'lucide-react'

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Command Centre' },
    { path: '/surveillance', icon: Camera, label: 'Surveillance' },
    { path: '/perimeter', icon: Map, label: 'Perimeter Map' },
    { path: '/guards', icon: Shield, label: 'Guard Intel' },
    { path: '/vehicles', icon: Car, label: 'Vehicle Access' },
    { path: '/threats', icon: AlertTriangle, label: 'Threat Intel' },
    { path: '/incidents', icon: Siren, label: 'Incidents' },
]

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon">DE</div>
                <span className="logo-text">Digital Eye</span>
            </div>
            <nav className="sidebar-nav">
                {navItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        <item.icon />
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}
