import React, { useState, useRef } from 'react';
import { FileText, Download, Eye, X, CheckCircle, Printer, Calendar, MapPin, Zap, IndianRupee, Clock, Leaf } from 'lucide-react';
import './ReportsScreen.css';

const generateReportDate = (daysAgo) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function ReportsScreen({ data }) {
    const [viewingReport, setViewingReport] = useState(null);
    const printRef = useRef(null);

    const results = data?.results;
    const inputs = data?.inputs;

    const reports = [
        {
            id: 1,
            title: 'Feasibility Report',
            subtitle: inputs?.millName || 'Maharashtra Demo Mill',
            date: generateReportDate(0),
            status: 'Complete',
            type: 'feasibility'
        },
        {
            id: 2,
            title: 'ROI Projection Report',
            subtitle: '3-year financial model',
            date: generateReportDate(1),
            status: 'Complete',
            type: 'roi'
        },
        {
            id: 3,
            title: 'Byproduct Revenue Analysis',
            subtitle: 'Biochar, Syngas & Carbon Credits',
            date: generateReportDate(2),
            status: 'Complete',
            type: 'byproduct'
        }
    ];

    const kpi = results ? {
        yield: Math.round(results.h2YieldPerDay).toLocaleString(),
        cost: `₹${Math.round(results.productionCost)}`,
        payback: results.paybackPeriod.toFixed(1),
        co2: Math.round(results.co2SavedYear).toLocaleString(),
        revenue: results.totalRevenuePotentialCrore?.toFixed(2),
        byproductRev: results.totalByproductRevenueCrore?.toFixed(2)
    } : {
        yield: '2,850', cost: '₹318', payback: '3.4', co2: '93,307', revenue: '48.20', byproductRev: '12.50'
    };

    const complianceChecklist = [
        { label: 'MNRE Green Hydrogen subsidy application filed', checked: true },
        { label: 'BIS IS 17314 gasifier compliance reviewed', checked: true },
        { label: 'State PCB No Objection Certificate status', checked: true },
        { label: 'PESO pressure vessel safety clearance', checked: false },
        { label: 'Fire NOC for hydrogen storage facility', checked: true },
        { label: 'CEA grid interconnection approval', checked: false }
    ];

    const handlePrint = () => {
        const content = printRef.current;
        if (!content) return;
        const win = window.open('', '_blank');
        win.document.write(`
      <html><head><title>BagasseH2 Report</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; padding: 2rem; color: #1a1a1a; }
        h1 { color: #00A896; border-bottom: 2px solid #00A896; padding-bottom: 0.5rem; }
        h2 { color: #153A2A; margin-top: 1.5rem; }
        table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
        th, td { border: 1px solid #ddd; padding: 0.5rem; text-align: left; }
        th { background: #00A896; color: white; }
        .metrics { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
        .metric { background: #f0f0f0; padding: 0.75rem; border-radius: 4px; }
        .metric strong { display: block; color: #00A896; font-size: 1.2rem; }
        .check { color: #02C39A; } .uncheck { color: #EF476F; }
        @media print { body { padding: 1rem; } }
      </style></head><body>
      <h1>🌿 BagasseH2 Optimizer — ${viewingReport?.title}</h1>
      <p><strong>Mill:</strong> ${inputs?.millName || 'Demo Mill'} | <strong>Location:</strong> ${inputs?.location || 'Maharashtra'} | <strong>Date:</strong> ${viewingReport?.date}</p>
      ${content.innerHTML}
      </body></html>
    `);
        win.document.close();
        win.print();
    };

    return (
        <div className="reports-container animate-fade-in">
            <div className="reports-header">
                <div>
                    <h2><FileText size={22} /> Generated Reports</h2>
                    <p>{reports.length} reports available</p>
                </div>
                <button className="primary-button" onClick={() => alert('All reports downloaded (mocked).')}>
                    <Download size={16} /> Download All
                </button>
            </div>

            <div className="reports-list">
                {reports.map(report => (
                    <div key={report.id} className="report-row">
                        <div className="report-info">
                            <FileText size={20} className="text-primary" />
                            <div>
                                <h4>{report.title}</h4>
                                <p>{report.subtitle}</p>
                            </div>
                        </div>
                        <div className="report-meta">
                            <span className="report-date"><Calendar size={14} /> {report.date}</span>
                            <span className="report-status"><CheckCircle size={14} /> {report.status}</span>
                        </div>
                        <div className="report-actions">
                            <button className="view-btn" onClick={() => setViewingReport(report)}>
                                <Eye size={16} /> View
                            </button>
                            <button className="pdf-btn" onClick={() => { setViewingReport(report); setTimeout(handlePrint, 300); }}>
                                <Download size={16} /> PDF
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Report Modal */}
            {viewingReport && (
                <div className="report-modal-overlay" onClick={() => setViewingReport(null)}>
                    <div className="report-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{viewingReport.title}</h3>
                            <div className="modal-header-actions">
                                <button className="icon-btn" onClick={handlePrint}><Printer size={18} /></button>
                                <button className="icon-btn" onClick={() => setViewingReport(null)}><X size={18} /></button>
                            </div>
                        </div>
                        <div className="modal-body" ref={printRef}>
                            <div className="modal-info-bar">
                                <span><MapPin size={14} /> {inputs?.location || 'Maharashtra'}</span>
                                <span><Calendar size={14} /> {viewingReport.date}</span>
                                <span>Mill: <strong>{inputs?.millName || 'Demo Mill'}</strong></span>
                            </div>

                            <h4>Key Metrics Summary</h4>
                            <div className="modal-metrics">
                                <div className="modal-metric"><Zap size={16} /><span>H₂ Yield</span><strong>{kpi.yield} kg/day</strong></div>
                                <div className="modal-metric"><IndianRupee size={16} /><span>Cost</span><strong>{kpi.cost}/kg</strong></div>
                                <div className="modal-metric"><Clock size={16} /><span>Payback</span><strong>{kpi.payback} yrs</strong></div>
                                <div className="modal-metric"><Leaf size={16} /><span>CO₂ Saved</span><strong>{kpi.co2} t/yr</strong></div>
                            </div>

                            <h4>Byproduct Revenue Breakdown</h4>
                            <table className="modal-table">
                                <thead><tr><th>Byproduct</th><th>Daily Yield</th><th>Revenue (₹/day)</th></tr></thead>
                                <tbody>
                                    {results?.byproductData ? Object.entries(results.byproductData).map(([key, val]) => (
                                        <tr key={key}>
                                            <td style={{ textTransform: 'capitalize' }}>{key}</td>
                                            <td>{val.yield.toFixed(1)} {key === 'syngas' ? 'Nm³' : key === 'steam' ? 'MWh' : 'kg'}</td>
                                            <td>₹{Math.round(val.revenue).toLocaleString()}</td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="3" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>Run simulation for live data</td></tr>
                                    )}
                                </tbody>
                            </table>

                            <h4>AI Recommendation</h4>
                            <p className="ai-rec-text">
                                Based on the gasification model analysis, this mill shows {results?.paybackPeriod < 3 ? 'excellent' : 'strong'} viability
                                for green hydrogen production. The optimal temperature band of {results?.optimalTemp || 800}°C with the given moisture
                                content yields maximum H₂ output. We recommend pursuing MNRE subsidy applications immediately and partnering
                                with regional biochar buyers to unlock an additional ₹{kpi.byproductRev} Cr/year in byproduct revenue.
                            </p>

                            <h4>MNRE Compliance Checklist</h4>
                            <div className="compliance-list">
                                {complianceChecklist.map((item, i) => (
                                    <label key={i} className="compliance-item">
                                        <input type="checkbox" checked={item.checked} readOnly />
                                        <span>{item.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}


