import React, { useState, useEffect } from 'react';
import { generateAIReport } from '../utils/aiPromptBuilder';
import { Bot, FileText, CheckCircle, AlertTriangle, Play, Building2, Download } from 'lucide-react';
import './AIReport.css';

export default function AIReport({ data }) {
    const [loading, setLoading] = useState(true);
    const [reportData, setReportData] = useState(null);

    useEffect(() => {
        if (data) {
            setLoading(true);
            // Simulate API call delay
            setTimeout(() => {
                const generated = generateAIReport(data.inputs, data.results);
                setReportData(generated);
                setLoading(false);
            }, 1500);
        }
    }, [data]);

    if (!data) return null;

    return (
        <div className="ai-report-container animate-fade-in">
            <div className="report-header">
                <div className="title-area">
                    <Bot size={28} className="text-secondary" />
                    <div>
                        <h2>AI Feasibility Report</h2>
                        <p>Generated via BagasseH2 Optimization Engine (GPT-4o Model)</p>
                    </div>
                </div>
                <button className="secondary-button" disabled={loading}>
                    <Download size={16} /> Export PDF
                </button>
            </div>

            {loading ? (
                <div className="ai-loading">
                    <div className="spinner"></div>
                    <p>Synthesizing mill parameters and generating NGHM-aligned feasibility report...</p>
                    <div className="mock-prompt">
                        <strong>Internal Prompt Executing:</strong>
                        <code>
                            "You are a Green Hydrogen process engineer... parameters: {data.inputs.millName}, {data.inputs.bagasse} t/yr..."
                        </code>
                    </div>
                </div>
            ) : (
                <div className="report-content">

                    <div className="report-card exec-summary">
                        <h3><FileText size={18} /> Executive Summary</h3>
                        <p>{reportData.report.executiveSummary}</p>
                    </div>

                    <div className="report-grid">
                        <div className="report-card">
                            <h3><CheckCircle size={18} className="text-primary" /> Optimal Process Conditions</h3>
                            <ul>
                                <li><strong>Temperature:</strong> {reportData.report.optimalConditions.temperature}</li>
                                <li><strong>Equivalence Ratio (ER):</strong> {reportData.report.optimalConditions.equivalenceRatio}</li>
                                <li><strong>Moisture Prep:</strong> {reportData.report.optimalConditions.moisturePrep}</li>
                            </ul>
                        </div>

                        <div className="report-card">
                            <h3><IndianRupee size={18} className="text-secondary" /> Revenue Breakdown</h3>
                            <div className="rev-grid">
                                <span>Hydrogen:</span> <strong>{reportData.report.revenueBreakdown.hydrogen}</strong>
                                <span>Byproducts:</span> <strong>{reportData.report.revenueBreakdown.byproducts}</strong>
                                <span className="total">Total Potential:</span> <strong className="total">{reportData.report.revenueBreakdown.total}</strong>
                            </div>
                        </div>

                        <div className="report-card risk-card">
                            <h3><AlertTriangle size={18} /> Top Risk Factor</h3>
                            <p>{reportData.report.topRiskFactor}</p>
                        </div>

                        <div className="report-card next-step">
                            <h3><Play size={18} /> Recommended Next Step</h3>
                            <p>{reportData.report.recommendedNextStep}</p>
                        </div>
                    </div>

                    <div className="report-card vendors-list">
                        <h3><Building2 size={18} /> Matched MNRE-Approved Gasification Vendors</h3>
                        <div className="v-grid">
                            {reportData.report.matchedVendors.map(vendor => (
                                <div key={vendor.id} className="vendor-item">
                                    <h4>{vendor.name}</h4>
                                    <span className="v-loc">{vendor.location}</span>
                                    <p>{vendor.specialty}</p>
                                    <a href={`mailto:${vendor.contact}`}>{vendor.contact}</a>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
}

// Dummy IndianRupee component since it wasn't imported from lucide
function IndianRupee(props) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}><path d="M6 3h12" /><path d="M6 8h12" /><path d="m6 13 8.5 8" /><path d="M6 13h3" /><path d="M9 13c6.667 0 6.667-10 0-10" /></svg>
}
