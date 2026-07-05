export const calculateSimulation = (inputs) => {
    const { bagasse, moisture, targetOutput, energyBudget, equivalenceRatio = 0.25 } = inputs;

    // 1. Core Simulation Logic
    const bagasseDaily = bagasse / 365; // tonnes/day
    const moistureFraction = moisture / 100;
    const dryFraction = 0.85; // Lignocellulosic content
    const h2ContentFraction = 0.18; // 18% vol in syngas

    // Gasification Efficiency based on Equivalence Ratio (peaks at ER 0.25 = 0.72)
    let gasificationEfficiency = 0.72 - Math.abs(equivalenceRatio - 0.25) * 1.5;
    if (gasificationEfficiency < 0) gasificationEfficiency = 0;

    // H₂ Yield formula
    const h2YieldPerDay = bagasseDaily * (1 - moistureFraction) * dryFraction * gasificationEfficiency * h2ContentFraction * 1000;

    // Optimal Temp Band
    let optimalTemp = 800;
    if (moisture < 45) optimalTemp = 700;
    else if (moisture > 55) optimalTemp = 900;

    const optimalConditions = `Optimal gasification at ${optimalTemp}°C with ER=${equivalenceRatio}.`;

    // 2. Financial Modeling
    const capacityRatio = h2YieldPerDay / 1000;
    const capexCrore = capacityRatio * 15; // ₹15 Cr for 1000 kg/day plant

    // Annualized CAPEX = P * [ r * (1+r)^n ] / [ (1+r)^n - 1 ] over 15 years @ 10%
    const r = 0.10;
    const n = 15;
    const annualizedCapex = capexCrore * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    // OPEX: 18% of CAPEX
    const opexCrore = capexCrore * 0.18;

    const annualH2YieldKg = h2YieldPerDay * 365;
    // Production Cost (₹/kg H₂) = (CAPEX_annualized + OPEX_annual) / (Annual Yield)
    // Convert Crores to INR (1 Cr = 10,000,000)
    const productionCost = ((annualizedCapex + opexCrore) * 10000000) / annualH2YieldKg;

    // CO₂ Saved: vs grey hydrogen baseline
    const co2SavedYear = annualH2YieldKg * 9 / 1000; // tonnes/year

    // H2 Revenue
    const h2SellingPrice = 400; // ₹400/kg
    const h2RevenueCrore = (annualH2YieldKg * h2SellingPrice) / 10000000;

    // 3. Byproducts Marketplace Calculation
    const dryBagasseAnnual = bagasse * (1 - moistureFraction);

    // Biochar: ~12% of dry bagasse. Price: ₹12,000/t average.
    const biocharYieldAnnual = dryBagasseAnnual * 0.12;
    const biocharRevenueCrore = (biocharYieldAnnual * 12000) / 10000000;

    // Syngas: ~2.5 Nm³/kg dry bagasse = 2500 Nm3/tonne. Price: ₹6/Nm³.
    const syngasYieldAnnual = dryBagasseAnnual * 2500;
    const syngasRevenueCrore = (syngasYieldAnnual * 6) / 10000000;

    // Tar: ~4% of feedstock (wet). Price: ₹8,000/t.
    const tarYieldAnnual = bagasse * 0.04;
    const tarRevenueCrore = (tarYieldAnnual * 8000) / 10000000;

    // Ash/Slag: ~5% of feedstock. Price: ₹2,000/t.
    const ashYieldAnnual = bagasse * 0.05;
    const ashRevenueCrore = (ashYieldAnnual * 2000) / 10000000;

    // Steam/Heat: ~3 MWh/tonne. Price: ₹2500/MWh.
    const steamYieldAnnual = bagasse * 3;
    const steamRevenueCrore = (steamYieldAnnual * 2500) / 10000000;

    // Carbon Credits (3.2 t CO2 / t biochar) at ₹1,200/credit
    const carbonCreditsYield = biocharYieldAnnual * 3.2;
    const carbonCreditsRevenueCrore = (carbonCreditsYield * 1200) / 10000000;

    const totalByproductRevenueCrore = biocharRevenueCrore + syngasRevenueCrore + tarRevenueCrore + ashRevenueCrore + steamRevenueCrore + carbonCreditsRevenueCrore;
    const totalRevenuePotentialCrore = h2RevenueCrore + totalByproductRevenueCrore;

    // 4. ROI Timeline & Cashflows
    const netCashFlowH2Only = h2RevenueCrore - opexCrore;
    const netCashFlowTotal = totalRevenuePotentialCrore - opexCrore;

    let paybackPeriod = capexCrore / netCashFlowTotal;
    if (netCashFlowTotal <= 0) paybackPeriod = 999;

    const roiData = [];
    for (let year = 0; year <= 6; year++) {
        if (year === 0) {
            roiData.push({ year: `Year ${year}`, cashFlowH2: -Math.round(capexCrore), cashFlowTotal: -Math.round(capexCrore) });
        } else {
            const prevH2 = roiData[year - 1].cashFlowH2;
            const prevTotal = roiData[year - 1].cashFlowTotal;
            roiData.push({
                year: `Year ${year}`,
                cashFlowH2: Math.round(prevH2 + netCashFlowH2Only),
                cashFlowTotal: Math.round(prevTotal + netCashFlowTotal)
            });
        }
    }

    // Grouped Output for the Byproducts Module
    const byproductData = {
        biochar: { yield: biocharYieldAnnual / 365, revenue: (biocharRevenueCrore * 10000000) / 365 },
        syngas: { yield: syngasYieldAnnual / 365, revenue: (syngasRevenueCrore * 10000000) / 365 },
        tar: { yield: tarYieldAnnual / 365, revenue: (tarRevenueCrore * 10000000) / 365 },
        ash: { yield: ashYieldAnnual / 365, revenue: (ashRevenueCrore * 10000000) / 365 },
        steam: { yield: steamYieldAnnual / 365, revenue: (steamRevenueCrore * 10000000) / 365 },
        carbonCredits: { yield: carbonCreditsYield / 365, revenue: (carbonCreditsRevenueCrore * 10000000) / 365 }
    };

    return {
        h2YieldPerDay,
        optimalTemp,
        productionCost,
        co2SavedYear,
        paybackPeriod,
        capexCrore,
        opexCrore,
        optimalConditions,
        roiData,
        h2RevenueCrore,
        totalByproductRevenueCrore,
        totalRevenuePotentialCrore,
        byproductData,
        equivalenceRatio,
        gasificationEfficiency
    };
};
