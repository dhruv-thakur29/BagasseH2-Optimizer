import React, { useState } from 'react';
import { Leaf, Flame, Droplet, Mountain, Wind, MapPin, IndianRupee as Rupee, Globe, Send, X, Filter, Check } from 'lucide-react';
import { byproductBuyers } from '../data/buyers';
import './ByproductMarketplace.css';

const FILTER_OPTIONS = ['All', 'High Value', 'Carbon Credits', 'Industrial'];

export default function ByproductMarketplace({ data }) {
    const [showModal, setShowModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [activeFilter, setActiveFilter] = useState('All');
    const [buyerForm, setBuyerForm] = useState({ name: '', mill: '', qty: '', email: '' });
    const [toast, setToast] = useState(null);

    if (!data || !data.results) return (
        <div className="marketplace-container animate-fade-in">
            <div className="empty-state">
                <Globe size={48} className="text-primary" />
                <h3>Run a simulation first</h3>
                <p>Marketplace data populates from your gasification model results.</p>
            </div>
        </div>
    );

    const { byproductData, totalByproductRevenueCrore } = data.results;

    const byproducts = [
        { key: 'biochar', name: '🌱 Biochar', icon: <Leaf size={24} />, unit: 'kg/day', category: 'Carbon Credits', price: '₹12,000/t', color: '#02C39A' },
        { key: 'syngas', name: '💨 Residual Syngas', icon: <Flame size={24} />, unit: 'Nm³/day', category: 'High Value', price: '₹6/Nm³', color: '#FFB703' },
        { key: 'tar', name: '🧪 Tar / Condensate', icon: <Droplet size={24} />, unit: 'kg/day', category: 'Industrial', price: '₹8,000/t', color: '#EF476F' },
        { key: 'ash', name: '🏗️ Ash / Slag', icon: <Mountain size={24} />, unit: 'kg/day', category: 'Industrial', price: '₹2,000/t', color: '#A0C4B6' },
        { key: 'steam', name: '♨️ Process Steam', icon: <Wind size={24} />, unit: 'MWh/day', category: 'High Value', price: '₹2,500/MWh', color: '#00A896' }
    ];

    const filteredByproducts = activeFilter === 'All'
        ? byproducts
        : byproducts.filter(b => b.category === activeFilter);

    // Carbon Credit Calculator
    const biocharDaily = byproductData?.biochar?.yield || 0;
    const carbonCreditsPerDay = biocharDaily * 0.0032 * 1200;

    const totalDailyRevenue = Object.values(byproductData || {}).reduce((sum, v) => sum + (v.revenue || 0), 0);

    const handleConnect = (productName) => {
        setSelectedProduct(productName);
        setBuyerForm({ name: '', mill: '', qty: '', email: '' });
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowModal(false);
        setToast(`Inquiry sent for ${selectedProduct}! Buyer will contact within 48 hours.`);
        setTimeout(() => setToast(null), 4000);
    };

    return (
        <div className="marketplace-container animate-fade-in">
            <div className="marketplace-header">
                <div>
                    <h2>Byproduct Marketplace</h2>
                    <p>Revenue streams from gasification byproducts</p>
                </div>
            </div>

            {/* Top KPI Cards */}
            <div className="market-kpi-row">
                <div className="market-kpi">
                    <span className="mkpi-label">Total Byproduct Revenue</span>
                    <span className="mkpi-value">₹{Math.round(totalDailyRevenue).toLocaleString()}/day</span>
                    <span className="mkpi-sub">₹{totalByproductRevenueCrore.toFixed(2)} Cr/year</span>
                </div>
                <div className="market-kpi carbon-kpi">
                    <span className="mkpi-label">🌱 Carbon Credits</span>
                    <span className="mkpi-value">₹{Math.round(carbonCreditsPerDay).toLocaleString()}/day</span>
                    <span className="mkpi-sub">Biochar {biocharDaily.toFixed(0)} kg × 0.0032 × ₹1,200</span>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="filter-bar">
                <Filter size={16} />
                {FILTER_OPTIONS.map(f => (
                    <button key={f} className={`filter-chip ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>
                        {f}
                    </button>
                ))}
            </div>

            {/* Byproduct Cards */}
            <div className="byproduct-grid">
                {filteredByproducts.map(bp => {
                    const bpData = byproductData?.[bp.key];
                    return (
                        <div key={bp.key} className="byproduct-card">
                            <div className="bp-header" style={{ borderLeftColor: bp.color }}>
                                <div className="bp-icon" style={{ color: bp.color }}>{bp.icon}</div>
                                <div>
                                    <h4>{bp.name}</h4>
                                    <span className="bp-category">{bp.category}</span>
                                </div>
                            </div>
                            <div className="bp-stats">
                                <div><span>Yield</span><strong>{bpData ? bpData.yield.toFixed(1) : '—'} {bp.unit}</strong></div>
                                <div><span>Market</span><strong>{bp.price}</strong></div>
                                <div><span>Revenue</span><strong>₹{bpData ? Math.round(bpData.revenue).toLocaleString() : '—'}/day</strong></div>
                            </div>
                            <button className="connect-btn" onClick={() => handleConnect(bp.name)}>
                                <Send size={14} /> Connect to Buyer
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Buyer Network */}
            <div className="buyer-section">
                <h3><MapPin size={18} /> Regional Buyer Network</h3>
                <div className="buyer-grid">
                    {byproductBuyers.map(buyer => (
                        <div key={buyer.id} className="buyer-card">
                            <span className="buyer-logo">{buyer.logo}</span>
                            <div>
                                <h4>{buyer.name}</h4>
                                <p>{buyer.type} — {buyer.location}</p>
                                <span className="buyer-bid">{buyer.bidPrice} • {buyer.requirement}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Connect Modal */}
            {showModal && (
                <div className="report-modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="connect-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Connect to {selectedProduct} Buyer</h3>
                            <button className="icon-btn" onClick={() => setShowModal(false)}><X size={18} /></button>
                        </div>
                        <form className="connect-form" onSubmit={handleSubmit}>
                            <input placeholder="Your Name" required value={buyerForm.name} onChange={e => setBuyerForm({ ...buyerForm, name: e.target.value })} />
                            <input placeholder="Mill Name" required value={buyerForm.mill} onChange={e => setBuyerForm({ ...buyerForm, mill: e.target.value })} />
                            <input placeholder="Quantity Available (kg/day)" type="number" required value={buyerForm.qty} onChange={e => setBuyerForm({ ...buyerForm, qty: e.target.value })} />
                            <input placeholder="Contact Email" type="email" required value={buyerForm.email} onChange={e => setBuyerForm({ ...buyerForm, email: e.target.value })} />
                            <button type="submit" className="primary-button" style={{ width: '100%', justifyContent: 'center' }}>
                                <Send size={16} /> Submit Inquiry
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Toast */}
            {toast && (
                <div className="toast-msg">
                    <Check size={16} /> {toast}
                </div>
            )}
        </div>
    );
}
