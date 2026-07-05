import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Beaker, ShoppingBag, ClipboardList, FileText, LogOut, User } from 'lucide-react';
import NotificationBell from './NotificationBell';
import './NavBar.css';

export default function NavBar({ session, onLogout }) {
    const navigate = useNavigate();
    const location = useLocation();

    const tabs = [
        { id: '/dashboard', label: 'Home', icon: <Home size={18} /> },
        { id: '/simulate', label: 'Simulate', icon: <Beaker size={18} /> },
        { id: '/marketplace', label: 'Marketplace', icon: <ShoppingBag size={18} /> },
        { id: '/deploy', label: 'Deploy', icon: <ClipboardList size={18} /> },
        { id: '/reports', label: 'Reports', icon: <FileText size={18} /> }
    ];

    const currentPath = location.pathname;

    return (
        <nav className="nav-bar">
            <div className="nav-container">
                <div className="nav-tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`nav-btn ${currentPath === tab.id ? 'active' : ''}`}
                            onClick={() => navigate(tab.id)}
                        >
                            {tab.icon} <span>{tab.label}</span>
                        </button>
                    ))}
                </div>
                <div className="nav-user-area">
                    {session && (
                        <>
                            <NotificationBell />
                            <span className="user-badge"><User size={14} /> {session.millName}</span>
                            <button className="logout-btn" onClick={onLogout}><LogOut size={16} /> Logout</button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
