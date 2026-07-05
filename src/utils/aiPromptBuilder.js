import { mnreVendors } from '../data/vendors';

export const generateAIReport = (inputs, results) => {
    // Build the structured report

    const { millName, location, moisture, bagasse, equivalenceRatio } = inputs;
    const {
        optimalTemp,
        paybackPeriod,
        productionCost,
        h2YieldPerDay,
        totalRevenuePotentialCrore,
        byproductsRevenueCrore,
        h2RevenueCrore
    } = results;

    const moistureIssue = moisture > 50 ? "High moisture content requires pre-drying" : "Moisture is within optimal bounds";
    const costImpact = moisture > 50 ? "increases thermal OPEX by approx 18%" : "minimizes excess heating costs";

    // Simulate an AI-generated structured response
    const report = {
        executiveSummary: `For ${millName} in ${location}, integrating a gasification module for ${bagasse.toLocaleString()} tonnes/yr of bagasse yields a highly viable ${h2YieldPerDay.toLocaleString('en-IN', { maximumFractionDigits: 0 })} kg/day Green Hydrogen facility with a payback of ${paybackPeriod.toFixed(1)} years.`,

        optimalConditions: {
            temperature: `${optimalTemp}°C`,
            equivalenceRatio: equivalenceRatio,
            moisturePrep: `${moistureIssue}, which ${costImpact}. Target lowering to < 45% for peak ER efficiency.`
        },

        revenueBreakdown: {
            hydrogen: `₹${h2RevenueCrore.toFixed(2)} Cr`,
            byproducts: `₹${byproductsRevenueCrore.toFixed(2)} Cr`,
            total: `₹${totalRevenuePotentialCrore.toFixed(2)} Cr`
        },

        topRiskFactor: `Feedstock Moisture Variability: ${moistureIssue} (${moisture}%). This ${costImpact} and dilutes H₂ volume fraction in the syngas.`,

        recommendedNextStep: "Initiate 'Feasibility Study: Resource Assessment' (Month 1-2) to finalize localized supply chain logistics.",

        // Pick vendors based on location or just return top 2
        matchedVendors: mnreVendors.slice(0, 3)
    };

    // Construct the prompt string that would theoretically be sent to OpenAI
    const promptString = `You are a Green Hydrogen process engineer specializing in biomass gasification in India. Given these mill parameters: 
- Mill: ${millName} (${location})
- Bagasse: ${bagasse} t/yr at ${moisture}% moisture
- ER: ${equivalenceRatio}
Generate a structured feasibility report with: process recommendations, revenue projections, risk flags, and next steps aligned with India's National Green Hydrogen Mission. Be specific with numbers. Keep it under 200 words.`;

    return { report, promptString };
};
