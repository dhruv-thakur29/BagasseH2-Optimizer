import React, { useState } from 'react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
    Zap, IndianRupee, Clock, Leaf, ArrowRight, Wallet, ArrowLeftRight, Target
} from 'lucide-react';
import { calculateSimulation } from '../utils/simulationEngine';
import './ResultsDashboard.css';

const CustomTooltip = ({ active, payload, label, unitX, unitY }) => {
    if (!active || !payload?.length) return null;
    return (
        <div style={{ background: '#153A2A', border: '1px solid #1E4E3B', padding: '0.6rem 0.9rem', borderRadius: 8, color: '#fff', fontSize: '0.82rem' }}>
            <p style={{ marginBottom: 2, fontWeight: 600 }}>{unitX ? `${label}${unitX}` : label}</p>
            {payload.map((p, i) => (
                <p key={i} style={{ color: p.color }}>{p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}{unitY || ''}</p>
            ))}
        </div>
    );
};

export default function ResultsDashboard({ data, onViewMarketplace }) {
    const [compareMode, setCompareMode] = useState(false);
    const [altMoisture, setAltMoisture] = useState(55);
    const [altBagasse, setAltBagasse] = useState(80000);

    if (!data) return null;
    const { results, inputs } = data;

    // Alt scenario
    const altInputs = { ...inputs, moisture: altMoisture, bagasse: altBagasse };
    const altResults = calculateSimulation(altInputs);

    // Yield vs Temperature (AreaChart, smooth curve, peak at 820)
    const yieldTempData = [700, 730, 760, 790, 820, 850, 880, 900].map(t => {
        const factor = 1 - Math.pow((t - 820) / 200, 2) * 0.3;
        return { temp: t, yield: Math.round(results.h2YieldPerDay * Math.max(0.6, factor)) };
    });

    // ER vs H₂ Quality chart (peak at ER=0.25)
    const erData = [0.20, 0.22, 0.25, 0.28, 0.30, 0.33, 0.35, 0.38, 0.40].map(er => {
        const quality = 100 - Math.pow((er - 0.25) / 0.05, 2) * 8;
        return { er: er.toFixed(2), quality: Math.max(50, Math.round(quality)) };
    });

    // Sensitivity
    const annualH2Kg = results.h2YieldPerDay * 365;
    const rev300 = (annualH2Kg * 300) / 10000000;
    const rev500 = (annualH2Kg * 500) / 10000000;
    const net300 = (rev300 + results.totalByproductRevenueCrore) - results.opexCrore;
    const net500 = (rev500 + results.totalByproductRevenueCrore) - results.opexCrore;
    const pb300 = net300 > 0 ? results.capexCrore / net300 : 999;
    const pb500 = net500 > 0 ? results.capexCrore / net500 : 999;

    const regionalTargetKg = 10000000;
    const progressPercent = Math.min(100, (annualH2Kg / regionalTargetKg) * 100).toFixed(2);

    // Winner logic for comparison
    const currentScore = results.productionCost + results.paybackPeriod * 10;
    const altScore = altResults.productionCost + altResults.paybackPeriod * 10;
    const winner = currentScore <= altScore ? 'current' : 'alt';

    return (
        <div className="dashboard-container animate-fade-in">
            <div className="dashboard-header">
                <div>
                    <h2>Simulation Results</h2>
                    <p>Analysis for <strong>{inputs.millName}</strong> in {inputs.location} at ER {inputs.equivalenceRatio}</p>
                </div>
                <div className="header-actions">
                    <button className={`toggle-btn ${compareMode ? 'active' : ''}`} onClick={() => setCompareMode(!compareMode)}>
                        <ArrowLeftRight size={16} /> {compareMode ? 'Exit Compare' : 'Compare Scenarios'}
                    </button>
                    <button className="primary-button" onClick={onViewMarketplace}>
                        View Byproducts <ArrowRight size={16} />
                    </button>
                </div>
            </div>

            {/* Comparison Panel */}
            {compareMode && (
                <div className="compare-panel">
                    <h4>Scenario B Parameters</h4>
                    <div className="compare-sliders">
                        <label>Bagasse: {altBagasse.toLocaleString()} t/yr
                            <input type="range" min="10000" max="200000" step="5000" value={altBagasse} onChange={e => setAltBagasse(Number(e.target.value))} />
                        </label>
                        <label>Moisture: {altMoisture}%
                            <input type="range" min="40" max="65" value={altMoisture} onChange={e => setAltMoisture(Number(e.target.value))} />
                        </label>
                    </div>
                </div>
            )}

            {/* KPI Cards */}
            <div className={`kpi-grid ${compareMode ? 'compare-grid' : 'five-cols'}`}>
                {compareMode && (
                    <>
                        <div className="kpi-compare-header">
                            <span className={winner === 'current' ? 'winner-badge' : ''}>Scenario A {winner === 'current' ? '🏆' : ''}</span>
                            <span>KPI</span>
                            <span className={winner === 'alt' ? 'winner-badge' : ''}>Scenario B {winner === 'alt' ? '🏆' : ''}</span>
                        </div>
                        {[
                            { label: 'H₂ Yield', a: `${Math.round(results.h2YieldPerDay).toLocaleString()} kg/d`, b: `${Math.round(altResults.h2YieldPerDay).toLocaleString()} kg/d` },
                            { label: 'Cost', a: `₹${Math.round(results.productionCost)}/kg`, b: `₹${Math.round(altResults.productionCost)}/kg` },
                            { label: 'Revenue', a: `₹${results.totalRevenuePotentialCrore.toFixed(1)} Cr`, b: `₹${altResults.totalRevenuePotentialCrore.toFixed(1)} Cr` },
                            { label: 'Payback', a: `${results.paybackPeriod.toFixed(1)} yrs`, b: `${altResults.paybackPeriod.toFixed(1)} yrs` },
                            { label: 'CO₂ Saved', a: `${Math.round(results.co2SavedYear).toLocaleString()} t/yr`, b: `${Math.round(altResults.co2SavedYear).toLocaleString()} t/yr` }
                        ].map((row, i) => (
                            <div className="kpi-compare-row" key={i}>
                                <span className="compare-val">{row.a}</span>
                                <span className="compare-label">{row.label}</span>
                                <span className="compare-val">{row.b}</span>
                            </div>
                        ))}
                    </>
                )}
                {!compareMode && (
                    <>
                        <KpiCard icon={<Zap size={20} />} label="H₂ Yield" value={`${Math.round(results.h2YieldPerDay).toLocaleString()} kg/d`} />
                        <KpiCard icon={<IndianRupee size={20} />} label="Production Cost" value={`₹${Math.round(results.productionCost)}/kg`} />
                        <KpiCard icon={<Wallet size={20} />} label="Total Revenue" value={`₹${results.totalRevenuePotentialCrore.toFixed(2)} Cr`} />
                        <KpiCard icon={<Clock size={20} />} label="Payback Period" value={`${results.paybackPeriod.toFixed(1)} yrs`} />
                        <KpiCard icon={<Leaf size={20} />} label="CO₂ Saved" value={`${Math.round(results.co2SavedYear).toLocaleString()} t/yr`} />
                    </>
                )}
            </div>

            {/* NGHM Progress Bar */}
            <div className="nghm-progress-container">
                <div className="nghm-header">
                    <Target size={18} className="text-secondary" />
                    <span>National Green Hydrogen Mission Contribution (Regional 10 KTPA Target)</span>
                    <span className="pct">{progressPercent}%</span>
                </div>
                <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${Math.max(2, progressPercent)}%` }}></div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="charts-grid">
                {/* ROI Timeline */}
                <div className="chart-item full-width">
                    <div className="chart-header">
                        <h3>Cumulative Cash Flow (ROI)</h3>
                        <span className="chart-tag">H₂ Only vs H₂ + Byproducts</span>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={results.roiData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="year" stroke="#A0C4B6" tick={{ fontSize: 12 }} />
                                <YAxis stroke="#A0C4B6" tick={{ fontSize: 12 }} />
                                <Tooltip content={<CustomTooltip unitY=" Cr" />} />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '10px' }} />
                                <Bar name="H₂-Only" dataKey="cashFlowH2" fill="rgba(239, 71, 111, 0.7)" radius={[4, 4, 0, 0]} />
                                <Bar name="H₂ + Byproducts" dataKey="cashFlowTotal" fill="#02C39A" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Yield vs Temperature — AreaChart */}
                <div className="chart-item">
                    <div className="chart-header"><h3>Yield vs. Temperature</h3></div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={250}>
                            <AreaChart data={yieldTempData}>
                                <defs>
                                    <linearGradient id="yieldGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00A896" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#00A896" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="temp" stroke="#A0C4B6" tick={{ fontSize: 12 }} />
                                <YAxis stroke="#A0C4B6" tick={{ fontSize: 12 }} />
                                <Tooltip content={<CustomTooltip unitX="°C" unitY=" kg/day" />} />
                                <Area type="monotone" dataKey="yield" name="H₂ Yield" stroke="#00A896" strokeWidth={3} fill="url(#yieldGrad)" dot={{ r: 4, fill: '#00A896' }} activeDot={{ r: 6 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* ER vs H₂ Quality */}
                <div className="chart-item">
                    <div className="chart-header"><h3>Equivalence Ratio vs H₂ Quality</h3></div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={erData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="er" stroke="#A0C4B6" tick={{ fontSize: 12 }} label={{ value: 'ER', position: 'insideBottomRight', offset: -5, fill: '#A0C4B6' }} />
                                <YAxis stroke="#A0C4B6" tick={{ fontSize: 12 }} domain={[50, 100]} />
                                <Tooltip content={<CustomTooltip unitY="% quality" />} />
                                <Line type="monotone" dataKey="quality" name="H₂ Quality" stroke="#FFB703" strokeWidth={3} dot={{ r: 4, fill: '#FFB703' }} activeDot={{ r: 6, fill: '#fff' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Sensitivity Table */}
                <div className="chart-item full-width">
                    <div className="chart-header"><h3>Revenue Sensitivity (H₂ Price)</h3></div>
                    <div className="sensitivity-table">
                        <div className="st-row header"><span>H₂ Market Price</span><span>Total Revenue</span><span>Payback</span></div>
                        <div className="st-row bearish"><span>₹300/kg (Bearish)</span><span>₹{(rev300 + results.totalByproductRevenueCrore).toFixed(2)} Cr</span><span>{pb300 > 50 ? 'Never' : pb300.toFixed(1) + ' yrs'}</span></div>
                        <div className="st-row neutral"><span>₹400/kg (Baseline)</span><span>₹{results.totalRevenuePotentialCrore.toFixed(2)} Cr</span><span>{results.paybackPeriod.toFixed(1)} yrs</span></div>
                        <div className="st-row bullish"><span>₹500/kg (Bullish)</span><span>₹{(rev500 + results.totalByproductRevenueCrore).toFixed(2)} Cr</span><span>{pb500.toFixed(1)} yrs</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function KpiCard({ icon, label, value }) {
    return (
        <div className="kpi-card">
            <div className="kpi-icon">{icon}</div>
            <div className="kpi-content">
                <span className="kpi-label">{label}</span>
                <span className="kpi-value">{value}</span>
            </div>
        </div>
    );
}


