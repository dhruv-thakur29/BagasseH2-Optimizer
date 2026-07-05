import React from 'react';
import { CheckCircle2, Circle, Clock, MoreHorizontal, User, Download, Calendar, IndianRupee, ShieldAlert, CheckSquare } from 'lucide-react';
import { regulatoryRequirements } from '../data/regulatoryChecklist';
import './DeploymentKanban.css';

export default function DeploymentKanban({ data }) {
    if (!data) return null;
    const { inputs, results } = data;

    // Mock function to simulate PDF download
    const handleDownloadPDF = () => {
        alert("Downloading Action Plan PDF...");
    };

    const columns = [
        {
            id: 'feasibility',
            title: 'Feasibility Study',
            status: 'completed',
            cards: [
                {
                    id: 1,
                    title: 'Resource Assessment',
                    duration: '3 Weeks',
                    cost: '₹2.5 Lakh',
                    assignee: 'Top-tier Consultant',
                    priority: 'High',
                    checklists: [
                        { text: `Localized bagasse survey for ${inputs.location}`, done: true },
                        { text: 'Moisture content seasonal variation study', done: true }
                    ]
                },
                {
                    id: 2,
                    title: 'Technical Simulation',
                    duration: '1 Week',
                    cost: '₹0 (Internal)',
                    assignee: 'AI Engine',
                    priority: 'Medium',
                    checklists: [
                        { text: `Optimal gasification at ${results.optimalTemp}°C confirmed`, done: true },
                        { text: 'Byproduct market mapping', done: true }
                    ]
                }
            ]
        },
        {
            id: 'vendor',
            title: 'Vendor Selection',
            status: 'in-progress',
            cards: [
                {
                    id: 3,
                    title: 'Gasifier OEM Shortlist',
                    duration: '4 Weeks',
                    cost: '₹5 Lakh',
                    assignee: 'Procurement Team',
                    priority: 'High',
                    checklists: [
                        { text: 'Request quotes from 3 specialized gasification providers', done: true },
                        { text: 'Evaluate carbon credit registry options', done: false }
                    ]
                }
            ]
        },
        {
            id: 'permits',
            title: 'Permit Filing',
            status: 'waiting',
            cards: [
                {
                    id: 4,
                    title: 'Core Approvals',
                    duration: '12-16 Weeks',
                    cost: '₹8 Lakh (Est. Fees)',
                    assignee: 'Legal / Mill Mgmt',
                    priority: 'Critical',
                    checklists: [
                        { text: 'Submit DPR to MNRE', done: false },
                        { text: 'PCB Consent to Establish', done: false }
                    ]
                }
            ]
        },
        {
            id: 'pilot',
            title: 'Pilot Setup',
            status: 'planned',
            cards: [
                {
                    id: 5,
                    title: 'Site Preparation',
                    duration: '6 Months',
                    cost: '40% of CAPEX',
                    assignee: 'EPC Vendor',
                    priority: 'Medium',
                    checklists: [
                        { text: 'Civil foundations for gasifier', done: false },
                        { text: 'High-pressure storage bunkers', done: false }
                    ]
                }
            ]
        },
        {
            id: 'scaleup',
            title: 'Scale-Up',
            status: 'planned',
            cards: [
                {
                    id: 6,
                    title: 'Full Capacity Run',
                    duration: 'Year 2+',
                    cost: 'Balance CAPEX',
                    assignee: 'Operations Head',
                    priority: 'Medium',
                    checklists: [
                        { text: `Targeting peak ${Math.round(results.h2YieldPerDay)} kg/d`, done: false },
                        { text: 'Grid export of excess steam/power', done: false }
                    ]
                }
            ]
        }
    ];

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed': return <CheckCircle2 size={18} className="status-icon success" />;
            case 'in-progress': return <Clock size={18} className="status-icon progress" />;
            case 'waiting': return <Clock size={18} className="status-icon waiting" />;
            default: return <Circle size={18} className="status-icon planned" />;
        }
    };

    return (
        <div className="kanban-container animate-fade-in">
            <div className="kanban-header">
                <div className="kanban-title">
                    <h2>Deployment Roadmap</h2>
                    <p>Projected timeline for implementing Green H₂ at <strong>{inputs.millName}</strong></p>
                </div>
                <button className="primary-button" onClick={handleDownloadPDF}>
                    <Download size={16} /> Download Action Plan PDF
                </button>
            </div>

            <div className="reg-reminders-panel">
                <div className="reg-panel-header">
                    <ShieldAlert size={18} className="text-warning" />
                    <h4>India Regulatory Checklist Items</h4>
                </div>
                <div className="reg-items">
                    {regulatoryRequirements.map((req, i) => (
                        <div key={i} className="reg-item">
                            <strong>{req.title}</strong> <span>({req.stage})</span>
                            <p>{req.description} — <small>Resp: {req.responsible}</small></p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="kanban-board">
                {columns.map(col => (
                    <div key={col.id} className="kanban-column">
                        <div className="column-header">
                            <div className="column-title-group">
                                {getStatusIcon(col.status)}
                                <h3>{col.title}</h3>
                            </div>
                            <span className="count-badge">{col.cards.length}</span>
                        </div>

                        <div className="column-cards">
                            {col.cards.map(card => (
                                <div key={card.id} className="kanban-card">
                                    <div className="card-top">
                                        <span className={`priority-tag ${card.priority.toLowerCase()}`}>
                                            {card.priority}
                                        </span>
                                        <MoreHorizontal size={14} className="card-menu" />
                                    </div>
                                    <h4 className="card-title">{card.title}</h4>

                                    {/* New Meta Info */}
                                    <div className="card-meta">
                                        <span title="Duration"><Calendar size={12} /> {card.duration}</span>
                                        <span title="Est. Cost"><IndianRupee size={12} /> {card.cost}</span>
                                    </div>

                                    {/* Checklist */}
                                    <div className="card-checklist">
                                        {card.checklists.map((chk, i) => (
                                            <div key={i} className={`chk-item ${chk.done ? 'done' : ''}`}>
                                                {chk.done ? <CheckSquare size={12} className="text-success" /> : <div className="empty-chk"></div>}
                                                <span>{chk.text}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="card-footer">
                                        <div className="assignee">
                                            <User size={12} /> {card.assignee}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
