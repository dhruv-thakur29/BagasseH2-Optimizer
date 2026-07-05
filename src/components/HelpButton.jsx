import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { HelpCircle, X } from 'lucide-react';
import './HelpButton.css';

const HELP_TEXT = {
    '/dashboard': 'This is your main dashboard. View last simulation KPIs, quick actions, and your H₂ readiness score.',
    '/simulate': 'Enter your mill parameters and run a gasification model. Results update dynamically with your inputs.',
    '/marketplace': 'View byproduct revenue streams, connect with buyers, and calculate carbon credits from your biochar.',
    '/deploy': 'Track your deployment roadmap with Kanban cards, regulatory checklists, and timeline milestones.',
    '/reports': 'View, download, and print generated feasibility reports. Click "View" for full details with PDF export.'
};

export default function HelpButton() {
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const text = HELP_TEXT[location.pathname] || 'Navigate using the tabs above to explore the platform.';

    return (
        <div className="help-btn-container">
            {open && (
                <div className="help-tooltip">
                    <button className="help-close" onClick={() => setOpen(false)}><X size={14} /></button>
                    <p>{text}</p>
                </div>
            )}
            <button className="help-fab" onClick={() => setOpen(!open)}>
                <HelpCircle size={22} />
            </button>
        </div>
    );
}
