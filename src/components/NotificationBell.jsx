import { useState, useRef, useEffect } from 'react';
import { Bell, TrendingUp, ClipboardList, Sprout, Factory } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './NotificationBell.css';

const initialNotifications = [
    { id: 1, icon: <TrendingUp size={16} />, text: 'H₂ market price updated: ₹412/kg', time: '1 hr ago', route: '/simulate', read: false, color: '#02C39A' },
    { id: 2, icon: <ClipboardList size={16} />, text: 'Deployment checklist: 2 tasks pending', time: '3 hrs ago', route: '/deploy', read: false, color: '#FFB703' },
    { id: 3, icon: <Sprout size={16} />, text: 'Carbon credit rate increased to ₹1,250/credit', time: '1 day ago', route: '/marketplace', read: false, color: '#00A896' },
    { id: 4, icon: <Factory size={16} />, text: 'New MNRE subsidy scheme announced', time: '2 days ago', route: '/reports', read: false, color: '#A0C4B6' }
];

export default function NotificationBell() {
    const [open, setOpen] = useState(false);
    const [notifications, setNotifications] = useState(initialNotifications);
    const ref = useRef(null);
    const navigate = useNavigate();

    const unreadCount = notifications.filter(n => !n.read).length;

    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleClick = (notif) => {
        setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, read: true } : n));
        setOpen(false);
        navigate(notif.route);
    };

    return (
        <div className="notif-wrapper" ref={ref}>
            <button className="notif-bell" onClick={() => setOpen(!open)}>
                <Bell size={18} />
                {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
            </button>
            {open && (
                <div className="notif-dropdown">
                    <div className="notif-dropdown-header">
                        <span>Notifications</span>
                        <button className="mark-all" onClick={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}>Mark all read</button>
                    </div>
                    {notifications.map(n => (
                        <div key={n.id} className={`notif-item ${n.read ? 'read' : ''}`} onClick={() => handleClick(n)}>
                            <div className="notif-icon" style={{ color: n.color }}>{n.icon}</div>
                            <div className="notif-content">
                                <span>{n.text}</span>
                                <small>{n.time}</small>
                            </div>
                            {!n.read && <div className="unread-dot"></div>}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
