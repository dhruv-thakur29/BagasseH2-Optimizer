import { useNavigate } from 'react-router-dom';
import { Beaker, ShoppingBag, ClipboardList, Zap, IndianRupee, Clock, Leaf, Target, CheckCircle, FileText, ShoppingCart, ListChecks, ArrowRight, Rocket } from 'lucide-react';
import { useState, useEffect } from 'react';
import HealthScore, { calculateHealthScore } from './HealthScore';
import './MainDashboard.css';

function CountUp({ end, duration = 1500, prefix = '', suffix = '' }) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let start = 0;
        const step = end / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= end) { setCount(end); clearInterval(timer); }
            else setCount(Math.floor(start));
        }, 16);
        return () => clearInterval(timer);
    }, [end, duration]);
    return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
}

export default function MainDashboard({ simulationData, session }) {
    const navigate = useNavigate();
    const millName = session?.millName || 'Mill Operator';

    const lastSim = simulationData?.results;
    const inputs = simulationData?.inputs;
    const hasSim = !!lastSim;

    const kpis = lastSim ? {
        yield: Math.round(lastSim.h2YieldPerDay),
        cost: Math.round(lastSim.productionCost),
        payback: lastSim.paybackPeriod.toFixed(1),
        co2: Math.round(lastSim.co2SavedYear)
    } : null;

    const simLabel = hasSim ? 'Last Simulation Results' : null;

    // NGHM Progress
    const annualH2Kg = kpis ? kpis.yield * 365 : 2850 * 365;
    const nghm5MMT = 5000000000;
    const millContributionPct = ((annualH2Kg / nghm5MMT) * 100).toFixed(4);
    const scaleUp70 = ((annualH2Kg * 70) / 1000000).toFixed(2);

    // Health Score
    const healthData = calculateHealthScore(inputs || { bagasse: 50000, moisture: 50, location: 'Maharashtra', energyBudget: 4 }, hasSim);

    return (
        <div className="main-dashboard animate-fade-in">
            {/* Welcome Banner */}
            <div className="welcome-banner">
                <div className="welcome-text">
                    <h2>Welcome back, {millName} 👋</h2>
                    <p>Your Green Hydrogen journey dashboard</p>
                </div>
                <button className="cta-button" onClick={() => navigate('/simulate')}>
                    Run New Simulation <ArrowRight size={18} />
                </button>
            </div>

            {/* KPI Cards or Empty State */}
            {!hasSim ? (
                <div className="empty-dashboard">
                    <Rocket size={48} className="text-primary" />
                    <h3>No simulations yet</h3>
                    <p>Run your first gasification model to see live KPIs here.</p>
                    <button className="cta-button" onClick={() => navigate('/simulate')}>
                        Run your first simulation →
                    </button>
                </div>
            ) : (
                <div className="dash-section">
                    <h3 className="section-label">{simLabel}</h3>
                    <div className="kpi-row">
                        <div className="dash-kpi-card"><div className="dash-kpi-icon"><Zap size={20} /></div><span className="dash-kpi-label">H₂ Yield</span><span className="dash-kpi-value"><CountUp end={kpis.yield} /> kg/day</span></div>
                        <div className="dash-kpi-card"><div className="dash-kpi-icon"><IndianRupee size={20} /></div><span className="dash-kpi-label">Production Cost</span><span className="dash-kpi-value">₹<CountUp end={kpis.cost} />/kg</span></div>
                        <div className="dash-kpi-card"><div className="dash-kpi-icon"><Clock size={20} /></div><span className="dash-kpi-label">Payback Period</span><span className="dash-kpi-value">{kpis.payback} years</span></div>
                        <div className="dash-kpi-card"><div className="dash-kpi-icon"><Leaf size={20} /></div><span className="dash-kpi-label">CO₂ Saved</span><span className="dash-kpi-value"><CountUp end={kpis.co2} /> t/yr</span></div>
                    </div>
                </div>
            )}

            {/* Quick Actions + Health Score */}
            <div className="dash-section">
                <h3 className="section-label">Quick Actions</h3>
                <div className="actions-and-health">
                    <div className="action-cards">
                        <div className="action-card" onClick={() => navigate('/simulate')}>
                            <Beaker size={28} className="action-icon text-primary" />
                            <h4>Run Simulation</h4>
                            <p>Start a new gasification model with your mill parameters.</p>
                        </div>
                        <div className="action-card" onClick={() => navigate('/marketplace')}>
                            <ShoppingBag size={28} className="action-icon text-secondary" />
                            <h4>Byproduct Marketplace</h4>
                            <p>View active buyers and estimated revenue streams.</p>
                        </div>
                        <div className="action-card" onClick={() => navigate('/deploy')}>
                            <ClipboardList size={28} className="action-icon text-warning" />
                            <h4>Deployment Planner</h4>
                            <p>Track your rollout progress and regulatory compliance.</p>
                        </div>
                    </div>
                    <HealthScore score={healthData.score} tips={healthData.tips} />
                </div>
            </div>

            {/* Bottom Section */}
            <div className="bottom-panels">
                <div className="bottom-panel nghm-panel">
                    <h3><Target size={18} /> India Green Hydrogen Mission Progress</h3>
                    <div className="nghm-bar-wrap">
                        <div className="nghm-bar-bg"><div className="nghm-bar-fill" style={{ width: `${Math.max(1, Math.min(100, millContributionPct * 100))}%` }}></div></div>
                        <span className="nghm-pct">{millContributionPct}%</span>
                    </div>
                    <p className="nghm-note">Your mill contributes {millContributionPct}% toward 5 MMT target</p>
                    <p className="nghm-scale">If 70 mills like yours adopt: <strong>{scaleUp70} MMT H₂/year</strong></p>
                </div>
                <div className="bottom-panel activity-panel">
                    <h3>Recent Activity Feed</h3>
                    <div className="activity-feed">
                        <div className="activity-item"><CheckCircle size={14} className="text-success" /> <span>Simulation completed — Maharashtra Mill</span><small>2 hrs ago</small></div>
                        <div className="activity-item"><FileText size={14} className="text-primary" /> <span>AI Report generated</span><small>1 day ago</small></div>
                        <div className="activity-item"><ShoppingCart size={14} className="text-secondary" /> <span>Biochar buyer matched</span><small>2 days ago</small></div>
                        <div className="activity-item"><ListChecks size={14} className="text-warning" /> <span>Deployment checklist updated</span><small>3 days ago</small></div>
                    </div>
                </div>
            </div>

            {/* Platform Stats Bar */}
            <div className="platform-stats-bar">
                <span>700+ Mills Addressable</span><span className="stat-divider">|</span>
                <span>₹13,800/mo operating cost</span><span className="stat-divider">|</span>
                <span>Break-even: 1 subscriber</span><span className="stat-divider">|</span>
                <span>Phase 1: 2 Maharashtra pilots</span>
            </div>
        </div>
    );
}

