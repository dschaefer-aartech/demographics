// --- SCENARIO DATASET & CONFIGURATION ---
let scenarioConfig = {
    name: "US 2026 (Modern)",
    defaultTFR: 1.84,
    defaultLifeExpectancy: 78.5
};

// --- INITIAL DATA & SIMULATION STATE ---
let tfr = scenarioConfig.defaultTFR;
let lifeExpectancy = scenarioConfig.defaultLifeExpectancy;
let currentYear = 2026;
let currentScenario = baseScenarios.us_2026;
let isPlaying = false;
let animTimer = null;
let playbackSpeed = 1000;
let simMode = "sandbox"; // default

// --- QUICK PRESETS CONFIGURATION ---
const presets = {
    babyBoom: {
        tfr: 2.80,
        lifeExpectancy: 78.5,
        description: "Post-war high fertility surge"
    },
    silverTsunami: {
        tfr: 1.30,
        lifeExpectancy: 86.0,
        description: "Ultra-low fertility coupled with extended longevity"
    },
    invertedStack: {
        tfr: 0.90,
        lifeExpectancy: 82.0,
        description: "Extreme demographic collapse scenario"
    }
};

function setSimMode(mode) {
    simMode = mode;
    
    // Toggle button active classes visually
    document.getElementById("mode-sandbox").classList.toggle("active", mode === "sandbox");
    document.getElementById("mode-historical").classList.toggle("active", mode === "historical");

    // Enable/disable sliders based on mode
    tfrSlider.disabled = (mode === "historical");
    lifeExpSlider.disabled = (mode === "historical");
}

/**
 * Applies a quick preset by updating TFR and Life Expectancy simultaneously.
 * @param {string} presetKey - Key from the presets object
 */
function applyPreset(presetKey) {
    const config = presets[presetKey];
    if (!config) return;

    // Update global variables
    tfr = config.tfr;
    lifeExpectancy = config.lifeExpectancy;

    // Update TFR UI inputs
    if (tfrInput) tfrInput.value = tfr.toFixed(2);
    if (tfrSlider) tfrSlider.value = tfr;

    // Update Life Expectancy UI inputs
    if (lifeExpInput) lifeExpInput.value = lifeExpectancy.toFixed(1);
    if (lifeExpSlider) lifeExpSlider.value = lifeExpectancy;

    // Trigger visual update (recalculates 0-4 cohort and redraws chart)
    recalculateBirthsPreview();
}

// Initial 2026 US Data Model (Millions)
let cohortData = [
    { age: "0-4",   male: 9.8,  female: 9.4 },
    { age: "5-9",   male: 10.2, female: 9.8 },
    { age: "10-14", male: 10.5, female: 10.1 },
    { age: "15-19", male: 10.8, female: 10.4 },
    { age: "20-24", male: 11.2, female: 10.7 },
    { age: "25-29", male: 11.8, female: 11.3 },
    { age: "30-34", male: 12.1, female: 11.7 },
    { age: "35-39", male: 11.9, female: 11.6 },
    { age: "40-44", male: 11.0, female: 10.8 },
    { age: "45-49", male: 10.2, female: 10.1 },
    { age: "50-54", male: 10.0, female: 10.0 },
    { age: "55-59", male: 10.4, female: 10.6 },
    { age: "60-64", male: 10.8, female: 11.2 },
    { age: "65-69", male: 9.9,  female: 10.6 },
    { age: "70-74", male: 8.2,  female: 9.1 },
    { age: "75-79", male: 6.0,  female: 7.0 },
    { age: "80-84", male: 3.8,  female: 4.8 },
    { age: "85-89", male: 2.1,  female: 3.0 },
    { age: "90-94", male: 0.9,  female: 1.5 },
    { age: "95-99", male: 0.3,  female: 0.6 },
    { age: "100+",  male: 0.1,  female: 0.2 }
];

let initialData = JSON.parse(JSON.stringify(cohortData));

// --- CHART SETUP ---
const svg = d3.select("#pyramid-svg");
const wrapper = document.getElementById("chart-wrapper");

let width = wrapper.clientWidth;
let height = wrapper.clientHeight;

const margin = { top: 20, right: 30, bottom: 20, left: 30 };
const centerGap = 50; 
const chartWidth = (width - margin.left - margin.right - centerGap) / 2;
const chartHeight = height - margin.top - margin.bottom;

const yScale = d3.scaleBand()
    .domain(cohortData.map(d => d.age))
    .range([chartHeight, 0])
    .padding(0.18);

let maxPop = 16.0; 

const xScale = d3.scaleLinear()
    .domain([0, maxPop])
    .range([0, chartWidth]);

const g = svg.append("g")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);

// Define Gradients
const defs = svg.append("defs");

const maleGrad = defs.append("linearGradient")
    .attr("id", "male-gradient")
    .attr("x1", "100%").attr("y1", "0%")
    .attr("x2", "0%").attr("y2", "0%");
maleGrad.append("stop").attr("offset", "0%").attr("stop-color", "#3b82f6");
maleGrad.append("stop").attr("offset", "100%").attr("stop-color", "#1d4ed8");

const femaleGrad = defs.append("linearGradient")
    .attr("id", "female-gradient")
    .attr("x1", "0%").attr("y1", "0%")
    .attr("x2", "100%").attr("y2", "0%");
femaleGrad.append("stop").attr("offset", "0%").attr("stop-color", "#ec4899");
femaleGrad.append("stop").attr("offset", "100%").attr("stop-color", "#be185d");

// Grid Lines
const gridTicks = [5, 10, 15];
gridTicks.forEach(tick => {
    g.append("line")
        .attr("class", "grid-line")
        .attr("x1", chartWidth - xScale(tick))
        .attr("x2", chartWidth - xScale(tick))
        .attr("y1", 0).attr("y2", chartHeight);

    g.append("line")
        .attr("class", "grid-line")
        .attr("x1", chartWidth + centerGap + xScale(tick))
        .attr("x2", chartWidth + centerGap + xScale(tick))
        .attr("y1", 0).attr("y2", chartHeight);
});

// Render Static Age Axis Labels
g.selectAll(".axis-label")
    .data(cohortData)
    .enter()
    .append("text")
    .attr("class", "axis-label")
    .attr("x", chartWidth + centerGap / 2)
    .attr("y", d => yScale(d.age) + yScale.bandwidth() / 2)
    .text(d => d.age);

// Initialize Bars
const maleBars = g.selectAll(".bar-male")
    .data(cohortData)
    .enter()
    .append("rect")
    .attr("class", "bar-male")
    .attr("x", d => chartWidth - xScale(d.male))
    .attr("y", d => yScale(d.age))
    .attr("width", d => xScale(d.male))
    .attr("height", yScale.bandwidth());

const femaleBars = g.selectAll(".bar-female")
    .data(cohortData)
    .enter()
    .append("rect")
    .attr("class", "bar-female")
    .attr("x", chartWidth + centerGap)
    .attr("y", d => yScale(d.age))
    .attr("width", d => xScale(d.female))
    .attr("height", yScale.bandwidth());

// --- RENDER ANNOTATION BRACKETS ---
function createInwardBracketPath(yTop, yBottom, xPos, xTarget, direction = "inward-left") {
    const dir = direction === "inward-left" ? 1 : -1;
    const yMid = (yTop + yBottom) / 2;
    const arrowDepth = 6;
    
    return `
        M ${xTarget} ${yTop} 
        H ${xPos} 
        V ${yMid - arrowDepth} 
        L ${xPos + (dir * arrowDepth)} ${yMid} 
        L ${xPos} ${yMid + arrowDepth} 
        V ${yBottom} 
        H ${xTarget}
    `;
}

const yWorkforceTop = yScale("60-64"); 
const yWorkforceBottom = yScale("15-19") + yScale.bandwidth();

const yFertileTop = yScale("45-49"); 
const yFertileBottom = yScale("15-19") + yScale.bandwidth();

const xWorkforceOuter = 10;
const xWorkforceCenter = chartWidth;

const xFertileOuter = chartWidth * 2 + centerGap - 10;
const xFertileCenter = chartWidth + centerGap;

g.append("path")
    .attr("class", "cohort-bracket bracket-workforce")
    .attr("d", createInwardBracketPath(yWorkforceTop, yWorkforceBottom, xWorkforceOuter, xWorkforceCenter, "inward-left"));

g.append("text")
    .attr("class", "bracket-label label-workforce")
    .attr("x", xWorkforceOuter - 12)
    .attr("y", (yWorkforceTop + yWorkforceBottom) / 2)
    .attr("dominant-baseline", "central")
    .attr("transform", `rotate(-90, ${xWorkforceOuter - 12}, ${(yWorkforceTop + yWorkforceBottom) / 2})`)
    .text("Workforce (15-64)");

g.append("path")
    .attr("class", "cohort-bracket bracket-fertile")
    .attr("d", createInwardBracketPath(yFertileTop, yFertileBottom, xFertileOuter, xFertileCenter, "inward-right"));

g.append("text")
    .attr("class", "bracket-label label-fertile")
    .attr("x", xFertileOuter + 12)
    .attr("y", (yFertileTop + yFertileBottom) / 2)
    .attr("dominant-baseline", "central")
    .attr("transform", `rotate(90, ${xFertileOuter + 12}, ${(yFertileTop + yFertileBottom) / 2})`)
    .text("Reproductive Age (15-49)");

// --- SIMULATION ENGINE ---
function stepSimulation() {
    currentYear++;

    // 0. If in Historical Track mode, check if scenario has a dynamic timeline
    if (simMode === "historical" && currentScenario.timeline && currentScenario.timeline[currentYear]) {
        const yearData = currentScenario.timeline[currentYear];
        
        tfr = yearData.tfr;
        lifeExpectancy = yearData.lifeExpectancy;

        // Auto-move sliders & input fields
        if (tfrInput) tfrInput.value = tfr.toFixed(2);
        if (tfrSlider) tfrSlider.value = tfr;
        if (lifeExpInput) lifeExpInput.value = lifeExpectancy.toFixed(1);
        if (lifeExpSlider) lifeExpSlider.value = lifeExpectancy;
    }

    const agingRate = 0.2; 
    let newCohort = JSON.parse(JSON.stringify(cohortData));

    const baselineLE = 78.5;
    const leRatio = lifeExpectancy / baselineLE;

    for (let i = cohortData.length - 1; i > 0; i--) {
        // Survival rate for aging into the next cohort
        let baseSurvival = Math.max(0.01, 1.0 - Math.pow(i / 20.5, 3.5)); 
        let survivalFactor = Math.min(0.999, Math.pow(baseSurvival, 1 / leRatio));

        // 1. Inflow from younger cohort (subject to survival)
        let inflowMale = cohortData[i - 1].male * agingRate * survivalFactor;
        let inflowFemale = cohortData[i - 1].female * agingRate * survivalFactor;

        // 2. Outflow aging out of current cohort
        let outflowMale = cohortData[i].male * agingRate;
        let outflowFemale = cohortData[i].female * agingRate;

        newCohort[i].male += inflowMale - outflowMale;
        newCohort[i].female += inflowFemale - outflowFemale;
    }

    // 2. Apply explicit mortality outflow to the 100+ band so it doesn't accumulate endlessly
    let topBandSurvival = Math.pow(0.2, 1 / leRatio); // Only ~20% of 100+ survive year-over-year
    newCohort[20].male *= topBandSurvival;
    newCohort[20].female *= topBandSurvival;

    // 3. Birth calculations
    let childbearingWomen = 0;
    for (let i = 3; i <= 9; i++) {
        childbearingWomen += cohortData[i].female;
    }

    let annualBirths = childbearingWomen * (tfr / 35);

    newCohort[0].male += (annualBirths * 0.51) - (cohortData[0].male * agingRate);
    newCohort[0].female += (annualBirths * 0.49) - (cohortData[0].female * agingRate);

    newCohort[0].male = Math.max(0, newCohort[0].male);
    newCohort[0].female = Math.max(0, newCohort[0].female);

    cohortData = newCohort;
    renderUpdate();
}

// --- RENDER & METRICS ---
function renderUpdate() {
    document.getElementById("current-year").innerText = currentYear;

    // 1. Find the highest population count across both sexes in the current cohort data
    const maxVal = d3.max(cohortData, d => Math.max(d.male, d.female)) || 1;

    // 2. Add a ~10% buffer so the longest bar never touches the exact edge
    const dynamicMax = Math.max(currentScenario.maxPopScale || 0, maxVal * 1.10);

    // 3. Update the D3 X-scale domain dynamically
    xScale.domain([0, dynamicMax]);

    // 4. (Optional) Update X-Axis / Gridlines if you have an axis element rendered
    if (typeof xAxisGroup !== 'undefined' && xAxisGroup) {
        xAxisGroup.transition()
            .duration(playbackSpeed * 0.8)
            .ease(d3.easeLinear)
            .call(d3.axisBottom(xScale).ticks(5));
    }

    // 5. Update Male Bars (re-applying xScale dynamically)
    g.selectAll(".bar-male")
        .data(cohortData)
        .transition()
        .duration(playbackSpeed * 0.8)
        .ease(d3.easeLinear)
        .attr("x", d => chartWidth - xScale(Math.max(0, d.male)))
        .attr("width", d => xScale(Math.max(0, d.male)));

    // 6. Update Female Bars (re-applying xScale dynamically)
    g.selectAll(".bar-female")
        .data(cohortData)
        .transition()
        .duration(playbackSpeed * 0.8)
        .ease(d3.easeLinear)
        .attr("width", d => xScale(Math.max(0, d.female)));

    updateMetrics();
}

// Dynamic Median Age & Population Metrics
function updateMetrics() {
    let totalPop = 0;
    let youthPop = 0;
    let seniorPop = 0;

    cohortData.forEach((d, idx) => {
        let pop = d.male + d.female;
        totalPop += pop;
        if (idx < 3) youthPop += pop;      // 0-14
        if (idx >= 13) seniorPop += pop;   // 65+
    });

    let workingPop = totalPop - (youthPop + seniorPop);
    let depRatio = ((youthPop + seniorPop) / workingPop) * 100;

    // --- MEDIAN AGE INTERPOLATION CALCULATION ---
    let halfPop = totalPop / 2;
    let accumulatedPop = 0;
    let medianAge = 0;

    for (let i = 0; i < cohortData.length; i++) {
        let cohortPop = cohortData[i].male + cohortData[i].female;
        
        if (accumulatedPop + cohortPop >= halfPop) {
            let neededPop = halfPop - accumulatedPop;
            let fraction = cohortPop > 0 ? neededPop / cohortPop : 0;
            let startAge = i * 5; // 5-year age bands
            medianAge = startAge + (fraction * 5);
            break;
        }
        accumulatedPop += cohortPop;
    }

    // Update Dashboard Indicators
    document.getElementById("val-median-age").innerText = medianAge.toFixed(1);
    document.getElementById("val-total-pop").innerText = Math.round(totalPop) + "M";
    document.getElementById("val-dependency-ratio").innerText = Math.round(depRatio) + "%";
}

// --- CONTROLS & EVENT LISTENERS ---
const playBtn = document.querySelector("#time-controls .time-control-button.primary");
const resetBtn = document.querySelector("#time-controls .time-control-button:first-child");

function togglePlay() {
    isPlaying = !isPlaying;
    if (isPlaying) {
        playBtn.innerText = "⏸ Pause";
        playBtn.style.color = "#ec4899";
        animTimer = setInterval(stepSimulation, playbackSpeed);
    } else {
        playBtn.innerText = "▶ Play";
        playBtn.style.color = "var(--accent-bronze)";
        clearInterval(animTimer);
    }
}

function resetSimulation() {
    if (isPlaying) togglePlay();
    currentYear = 2026;
    cohortData = JSON.parse(JSON.stringify(initialData));
    renderUpdate();
}

playBtn.addEventListener("click", togglePlay);
resetBtn.addEventListener("click", resetSimulation);

// --- MANUAL PARAMETER CONTROLS ---

// 1. TFR Controls
const tfrInput = document.getElementById("tfr-input");
const tfrSlider = document.getElementById("tfr-slider");

if (tfrInput && tfrSlider) {
    tfrInput.value = tfr.toFixed(2);
    tfrSlider.value = tfr;

    function updateTFR(val) {
        let parsed = parseFloat(val);
        if (isNaN(parsed)) return;
        parsed = Math.min(Math.max(parsed, 0.5), 5.0);
        
        tfr = parsed;
        tfrInput.value = parsed.toFixed(2);
        tfrSlider.value = parsed;

        if (!isPlaying) recalculateBirthsPreview();
    }

    tfrInput.addEventListener("input", (e) => updateTFR(e.target.value));
    tfrSlider.addEventListener("input", (e) => updateTFR(e.target.value));
}

// 2. Life Expectancy Controls
const lifeExpInput = document.getElementById("life-exp-input");
const lifeExpSlider = document.getElementById("life-exp-slider");

if (lifeExpInput && lifeExpSlider) {
    lifeExpInput.value = lifeExpectancy.toFixed(1);
    lifeExpSlider.value = lifeExpectancy;

    function updateLifeExpectancy(val) {
        let parsed = parseFloat(val);
        if (isNaN(parsed)) return;
        parsed = Math.min(Math.max(parsed, 60.0), 100.0);

        lifeExpectancy = parsed;
        lifeExpInput.value = parsed.toFixed(1);
        lifeExpSlider.value = parsed;

        if (!isPlaying) renderUpdate();
    }

    lifeExpInput.addEventListener("input", (e) => updateLifeExpectancy(e.target.value));
    lifeExpSlider.addEventListener("input", (e) => updateLifeExpectancy(e.target.value));
}

function recalculateBirthsPreview() {
    let childbearingWomen = 0;
    for (let i = 3; i <= 9; i++) {
        childbearingWomen += cohortData[i].female;
    }

    let annualBirths = childbearingWomen * (tfr / 35);
    cohortData[0].male = (annualBirths * 0.51) * 2.5; 
    cohortData[0].female = (annualBirths * 0.49) * 2.5;

    renderUpdate();
}