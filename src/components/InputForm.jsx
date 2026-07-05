import { useState } from 'react';
import { calculateSimulation } from '../utils/simulationEngine';
import { Factory, MapPin, Scale, Droplets, Zap, IndianRupee, ThermometerSun, Play } from 'lucide-react';
import './InputForm.css';

export default function InputForm({ onRunSimulation }) {
    const [formData, setFormData] = useState({
        millName: '',
        location: 'Maharashtra',
        bagasse: 50000,
        moisture: 48,
        equivalenceRatio: 0.25,
        targetOutput: 2000,
        energyBudget: 5,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'millName' || name === 'location' ? value : Number(value)
        }));
    };

    const handleSampleFill = () => {
        setFormData({
            millName: 'Green Mill Alpha',
            location: 'Maharashtra',
            bagasse: 125000,
            moisture: 45,
            equivalenceRatio: 0.25,
            targetOutput: 4000,
            energyBudget: 8.5
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.millName) {
            alert("Please enter a Mill Name.");
            return;
        }
        const results = calculateSimulation(formData);
        onRunSimulation({ inputs: formData, results });
    };

    return (
        <div className="form-container animate-fade-in">
            <div className="form-header">
                <div className="header-text">
                    <h2>Mill Parameters & Scenarios</h2>
                    <p>Configure the bio-gasification model bounds.</p>
                </div>
                <button type="button" className="sample-btn" onClick={handleSampleFill}>
                    <Play size={14} fill="currentColor" /> Demo Fill
                </button>
            </div>

            <form onSubmit={handleSubmit} className="input-form">

                {/* Basic Info */}
                <div className="form-section">
                    <h3>Basic Profile</h3>
                    <div className="input-group">
                        <label htmlFor="millName">
                            <Factory size={16} /> Mill Name
                        </label>
                        <input type="text" id="millName" name="millName" placeholder="e.g. Shree Renuka Sugars" value={formData.millName} onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label htmlFor="location">
                            <MapPin size={16} /> Location
                        </label>
                        <div className="select-wrapper">
                            <select id="location" name="location" value={formData.location} onChange={handleChange}>
                                <option value="Maharashtra">Maharashtra</option>
                                <option value="UP">Uttar Pradesh</option>
                                <option value="Karnataka">Karnataka</option>
                                <option value="Tamil Nadu">Tamil Nadu</option>
                                <option value="Punjab">Punjab</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Feedstock Metrics */}
                <div className="form-section">
                    <h3>Feedstock Profile</h3>
                    <div className="input-group slider-group">
                        <div className="slider-header">
                            <label htmlFor="bagasse"><Scale size={16} /> Bagasse Availability (t/year)</label>
                            <span className="slider-value">{formData.bagasse.toLocaleString()}</span>
                        </div>
                        <input type="range" id="bagasse" name="bagasse" min="10000" max="200000" step="1000" value={formData.bagasse} onChange={handleChange} />
                        <div className="slider-labels"><span>10k</span><span>200k</span></div>
                    </div>

                    <div className="input-group slider-group">
                        <div className="slider-header">
                            <label htmlFor="moisture"><Droplets size={16} /> Moisture Content (%)</label>
                            <span className="slider-value">{formData.moisture}%</span>
                        </div>
                        <input type="range" id="moisture" name="moisture" min="30" max="75" step="1" value={formData.moisture} onChange={handleChange} />
                        <div className="slider-labels"><span>30%</span><span>75%</span></div>
                    </div>
                </div>

                {/* Process Optimization */}
                <div className="form-section">
                    <h3>Process Engineering Bounds</h3>
                    <div className="input-group slider-group">
                        <div className="slider-header">
                            <label htmlFor="equivalenceRatio"><ThermometerSun size={16} /> Equivalence Ratio (ER)</label>
                            <span className="slider-value">{formData.equivalenceRatio.toFixed(2)}</span>
                        </div>
                        <input type="range" id="equivalenceRatio" name="equivalenceRatio" min="0.20" max="0.40" step="0.01" value={formData.equivalenceRatio} onChange={handleChange} />
                        <div className="slider-labels"><span>0.2</span><span>Peak 0.25</span><span>0.4</span></div>
                        <p className="field-hint">A lower ER favors syngas quality. Aim for ~0.25 for max H₂ yield.</p>
                    </div>
                </div>

                {/* Target Goals */}
                <div className="form-section">
                    <h3>Financial & Output Goals</h3>
                    <div className="side-by-side">
                        <div className="input-group">
                            <label htmlFor="targetOutput"><Zap size={16} /> Target H₂ Output (kg/d)</label>
                            <input type="number" id="targetOutput" name="targetOutput" placeholder="2000" value={formData.targetOutput} onChange={handleChange} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="energyBudget"><IndianRupee size={16} /> CAPEX Budget (₹ Cr)</label>
                            <input type="number" id="energyBudget" name="energyBudget" placeholder="15.0" step="0.5" value={formData.energyBudget} onChange={handleChange} />
                        </div>
                    </div>
                </div>

                <button type="submit" className="cta-button">
                    Run Gasification Model <span>→</span>
                </button>

            </form>
        </div>
    );
}
