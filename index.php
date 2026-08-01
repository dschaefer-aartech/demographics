<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Demographic Pyramid Simulator</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js"></script>  
    <script src="js/datasets.js" defer></script> 
    <script src="js/chart.js" defer></script> 
    <link rel="stylesheet" href="styles.css">
</head>
<body>

<div id="sim-dashboard">

    <!-- 1. HEADER AREA -->
    <header id="sim-header">
        <div id="scenario-status">
            <span>Scenario:</span>
            <select id="scenario-select" style="background: #1e1e1e; color: var(--accent-bronze); border: 1px solid var(--border-panel); border-radius: 8px; padding: 6px 12px; font-weight: bold; cursor: pointer;">
                <!-- Javascript dynamically populates options here -->
            </select>
        </div>
        <div id="current-year">2026</div>
    </header>

    <!-- 2. PYRAMID CHART MODULE -->
    <div id="sim-chart-container" class="module">
        <div id="chart-header">
            <div>Population Count (Age Cohort)</div>
            <div id="chart-legend">
                <span class="male">■ Male</span> / <span class="female">■ Female</span>
            </div>
        </div>
        
        <!-- SVG Canvas Target for D3 -->
        <div id="chart-wrapper">
            <svg id="pyramid-svg"></svg>
        </div>
    </div>

    <!-- 3. CONTROL PANEL (Right Side) -->
    <aside id="control-panel" class="module">
        <div id="control-panel-title">Simulation Parameters</div>
        
        <div id="param-inputs">

            <div class="control-group">
                <label class="control-label">Simulation Mode</label>
                <div style="display: flex; gap: 8px;">
                    <button id="mode-sandbox" class="preset-btn active" onclick="setSimMode('sandbox')">🎛️ Sandbox (Manual)</button>
                    <button id="mode-historical" class="preset-btn" onclick="setSimMode('historical')">📜 Historical Track</button>
                </div>
            </div>

            <div class="control-group">
                <label class="control-label" for="tfr-input">Fertility Rate (TFR)</label>
                <div style="display: flex; gap: 10px; align-items: center;">
                    <!-- Numerical Typing Input -->
                    <input type="number" id="tfr-input" min="0.5" max="5.0" step="0.05" value="1.8" 
                        style="width: 70px; height: 35px; background: #0d0d0d; border: 1px solid var(--border-panel); border-radius: 8px; color: var(--text-main); text-align: center; font-weight: bold;">
                    
                    <!-- Drag Slider -->
                    <input type="range" id="tfr-slider" min="0.5" max="5.0" step="0.05" value="1.8" 
                        style="flex: 1; accent-color: var(--accent-bronze); cursor: pointer;">
                </div>
            </div>

            <div class="control-group">
                <label class="control-label" for="life-exp-input">Life Expectancy (Years)</label>
                <div style="display: flex; gap: 10px; align-items: center;">
                    <!-- Numerical Input -->
                    <input type="number" id="life-exp-input" min="60" max="100" step="0.5" value="78.5" 
                        style="width: 70px; height: 35px; background: #0d0d0d; border: 1px solid var(--border-panel); border-radius: 8px; color: var(--text-main); text-align: center; font-weight: bold;">
                    
                    <!-- Drag Slider -->
                    <input type="range" id="life-exp-slider" min="60" max="100" step="0.5" value="78.5" 
                        style="flex: 1; accent-color: var(--accent-bronze); cursor: pointer;">
                </div>
            </div>

            <div class="control-group" style="margin-top: 20px;">
                <label class="control-label">Quick Presets</label>
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    <button class="preset-btn" onclick="applyPreset('babyBoom')">👶 Baby Boom</button>
                    <button class="preset-btn" onclick="applyPreset('silverTsunami')">👵 Silver Tsunami</button>
                    <button class="preset-btn" onclick="applyPreset('invertedStack')">🛠️ Inverted Stack</button>
                </div>
            </div>
        </div>

        <!-- TIME CONTROLS -->
        <div id="time-controls">
            <div class="time-control-button" title="Reset Simulation">⟲</div>
            <div class="time-control-button primary" title="Run Simulation">▶ Play</div>
            <div class="time-control-button" title="Playback Speed">1x ▾</div>
        </div>
    </aside>

    <!-- 4. KEY METRICS BAR -->
    <div id="key-metrics-bar">
        <div class="key-metric-card module">
            <div class="key-metric-icon">👤</div>
            <div class="key-metric-value" id="val-median-age">38.9</div>
            <div class="key-metric-label">Median Age (Years)</div>
        </div>

        <div class="key-metric-card module">
            <div class="key-metric-icon">📈</div>
            <div class="key-metric-value" id="val-total-pop">334M</div>
            <div class="key-metric-label">Total Population Count</div>
        </div>

        <div class="key-metric-card module">
            <div class="key-metric-icon">⚖️</div>
            <div class="key-metric-value" id="val-dependency-ratio">62%</div>
            <div class="key-metric-label">Dependency Ratio</div>
        </div>
    </div>

</div>

</body>

<script>
document.addEventListener("DOMContentLoaded", () => {
    /**
     * Dynamically switches base models, updates scales, and resets the simulation state
     */
    window.loadScenario = function(scenarioId) {
        if (!baseScenarios[scenarioId]) return;

        if (isPlaying) togglePlay(); // Pause if currently running

        currentScenario = baseScenarios[scenarioId];
        currentYear = currentScenario.startYear;
        tfr = currentScenario.defaultTFR;
        lifeExpectancy = currentScenario.defaultLifeExpectancy;

        // Clone fresh cohort data
        cohortData = JSON.parse(JSON.stringify(currentScenario.cohorts));
        initialData = JSON.parse(JSON.stringify(currentScenario.cohorts));

        // Update D3 X-Axis Scale dynamically for country size
        maxPop = currentScenario.maxPopScale;
        xScale.domain([0, maxPop]);

        // Update UI Controls
        if (tfrInput) tfrInput.value = tfr.toFixed(2);
        if (tfrSlider) tfrSlider.value = tfr;
        if (lifeExpInput) lifeExpInput.value = lifeExpectancy.toFixed(1);
        if (lifeExpSlider) lifeExpSlider.value = lifeExpectancy;

        renderUpdate();
    };

    // Populate UI Dropdown Options automatically from registry
    const scenarioSelect = document.getElementById("scenario-select");
    if (scenarioSelect) {
        Object.values(baseScenarios).forEach(scen => {
            const opt = document.createElement("option");
            opt.value = scen.id;
            opt.innerText = scen.name;
            scenarioSelect.appendChild(opt);
        });

        scenarioSelect.addEventListener("change", (e) => loadScenario(e.target.value));
    }
});
</script>

</html>