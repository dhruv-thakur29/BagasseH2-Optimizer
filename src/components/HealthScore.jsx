import React from 'react';
import './HealthScore.css';

const HIGH_DEMAND_STATES = ['Maharashtra', 'Gujarat', 'Tamil Nadu', 'Karnataka', 'Rajasthan'];

export function calculateHealthScore(inputs, hasSimulation) {
    let score = 0;
    const tips = [];
    if (inputs?.bagasse > 30000) { score += 25; } else { tips.push('Increase bagasse availability above 30,000 t/year'); }
    if (inputs?.moisture < 50) { score += 25; } else { tips.push('Reduce moisture below 50% through pre-drying'); }
    if (inputs?.location && HIGH_DEMAND_STATES.includes(inputs.location)) { score += 20; } else { tips.push('Consider relocation to a high H₂ demand state'); }
    if (inputs?.energyBudget > 5) { score += 20; } else { tips.push('Secure an energy budget above ₹5 Cr/year'); }
    if (hasSimulation) { score += 10; } else { tips.push('Run your first simulation to add 10 points'); }
    return { score, tips };
}

export default function HealthScore({ score, tips }) {
    const color = score < 40 ? '#EF476F' : score < 70 ? '#FFB703' : '#02C39A';
    const label = score < 40 ? 'Needs Improvement' : score < 70 ? 'Good Potential' : 'Excellent Candidate ✅';

    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference - (score / 100) * circumference;

    return (
        <div className="health-score-card">
            <h3>H₂ Readiness Score</h3>
            <div className="gauge-area">
                <svg width="140" height="140" viewBox="0 0 140 140">
                    <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--color-border)" strokeWidth="10" />
                    <circle cx="70" cy="70" r={radius} fill="none" stroke={color} strokeWidth="10"
                        strokeDasharray={circumference} strokeDashoffset={dashOffset}
                        strokeLinecap="round" transform="rotate(-90 70 70)"
                        style={{ transition: 'stroke-dashoffset 1.5s ease' }}
                    />
                    <text x="70" y="65" textAnchor="middle" fill={color} fontSize="28" fontWeight="700">{score}</text>
                    <text x="70" y="82" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10">/100</text>
                </svg>
            </div>
            <span className="health-label" style={{ color }}>{label}</span>
            {tips.length > 0 && (
                <div className="health-tips">
                    {tips.slice(0, 2).map((tip, i) => (
                        <p key={i}>💡 {tip}</p>
                    ))}
                </div>
            )}
        </div>
    );
}
