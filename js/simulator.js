/**
 * NexusArena 2026 - GenAI "What-If" Crisis & Contingency Simulator
 * Allows tournament directors to stress-test stadium resiliency under extreme scenarios.
 */

class CrisisSimulator {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentStadiumId = "metlife";
    this.selectedScenario = "storm";
    this.simulationResult = null;
    this.isSimulating = false;
  }

  setStadium(stadiumId) {
    this.currentStadiumId = stadiumId;
    this.simulationResult = null;
    this.render();
  }

  render() {
    if (!this.container) return;
    const stadium = STADIUMS_DATA[this.currentStadiumId] || STADIUMS_DATA.metlife;

    this.container.innerHTML = `
      <div class="simulator-wrapper">
        <div class="sim-header-card">
          <div class="sim-title-group">
            <span class="sim-badge">🔮 GenAI STRESS-TEST ENGINE</span>
            <h2>"What-If" Crisis & Tournament Contingency Simulator</h2>
            <p class="sim-sub">Run predictive simulations to evaluate stadium readiness, crowd safety buffers, and multi-agency response protocols for FIFA World Cup 2026.</p>
          </div>
        </div>

        <div class="sim-grid">
          <!-- Scenario Picker & Parameters -->
          <div class="sim-controls-card">
            <div class="sim-section-heading">
              <span class="sec-icon">⚙️</span>
              <h3>Select Crisis Scenario</h3>
            </div>

            <div class="scenario-cards-list">
              <div class="scenario-option ${this.selectedScenario === 'storm' ? 'selected' : ''}" onclick="crisisSimulator.selectScenario('storm')">
                <div class="sc-icon">⚡</div>
                <div class="sc-text">
                  <strong>Severe Thunderstorm & Lightning Warning at 75'</strong>
                  <span>Simulates pitch-level spectator sheltering, concourse surge & lightning delay.</span>
                </div>
              </div>

              <div class="scenario-option ${this.selectedScenario === 'metro_failure' ? 'selected' : ''}" onclick="crisisSimulator.selectScenario('metro_failure')">
                <div class="sc-icon">🚇</div>
                <div class="sc-text">
                  <strong>Main Metro/Rail Signal Failure during Final Egress</strong>
                  <span>Simulates 80,000 fans exiting with primary rail link offline; auxiliary shuttle activation.</span>
                </div>
              </div>

              <div class="scenario-option ${this.selectedScenario === 'gate_outage' ? 'selected' : ''}" onclick="crisisSimulator.selectScenario('gate_outage')">
                <div class="sc-icon">🚨</div>
                <div class="sc-text">
                  <strong>Biometric Turnstile Network Outage at Gate B</strong>
                  <span>Simulates 15,000 fans queuing outside with optical scanners offline; bypass SOP.</span>
                </div>
              </div>
            </div>

            <div class="sim-launch-area">
              <button class="btn-run-simulation ${this.isSimulating ? 'simulating' : ''}" onclick="crisisSimulator.runSimulation()">
                ${this.isSimulating ? '⏳ GenAI Computing Contingencies...' : '🚀 Run GenAI Predictive Simulation'}
              </button>
            </div>
          </div>

          <!-- Simulation Results & AI Action Plan -->
          <div class="sim-results-card">
            ${this._renderSimulationOutput(stadium)}
          </div>
        </div>
      </div>
    `;
  }

  _renderSimulationOutput(stadium) {
    if (this.isSimulating) {
      return `
        <div class="sim-loading-state">
          <div class="sim-spinner"></div>
          <h4>Running Neural Crowd & Transit Flow Simulation...</h4>
          <p>Analyzing 82,000 agent trajectories, exit gate throughput, and multi-agency response timings for ${stadium.name}.</p>
        </div>
      `;
    }

    if (!this.simulationResult) {
      return `
        <div class="sim-empty-state">
          <div class="sim-empty-icon">🧠</div>
          <h4>Ready for Stress Testing</h4>
          <p>Select a crisis scenario from the left and click <strong>"Run GenAI Predictive Simulation"</strong> to generate real-time impact metrics and multi-agency SOP protocols.</p>
        </div>
      `;
    }

    const res = this.simulationResult;

    return `
      <div class="sim-active-report">
        <div class="report-header">
          <div>
            <span class="report-badge">SIMULATION REPORT: ${res.category.toUpperCase()}</span>
            <h3>${res.title}</h3>
          </div>
          <span class="badge-tag badge-crit">${res.probability}</span>
        </div>

        <!-- Impact Forecast Metrics -->
        <div class="impact-metrics-grid">
          <div class="impact-box">
            <span class="impact-lbl">Egress Surge</span>
            <span class="impact-val text-coral">${res.impactMetrics.egressSurge}</span>
          </div>
          <div class="impact-box">
            <span class="impact-lbl">Transit Delay</span>
            <span class="impact-val text-gold">${res.impactMetrics.transitDelay}</span>
          </div>
          <div class="impact-box">
            <span class="impact-lbl">Energy / Grid Load</span>
            <span class="impact-val text-cyan">${res.impactMetrics.energyLoad}</span>
          </div>
          <div class="impact-box">
            <span class="impact-lbl">Safety Risk Index</span>
            <span class="impact-val text-neon">${res.impactMetrics.safetyRiskIndex}</span>
          </div>
        </div>

        <!-- AI Multi-Agency Action Plan -->
        <div class="sim-section">
          <h4>🤖 GenAI Recommended Action Plan</h4>
          <div class="sim-action-steps">
            ${res.aiActionPlan.map((step, idx) => `
              <div class="sim-step-item">
                <span class="sim-step-num">${idx + 1}</span>
                <span class="sim-step-text">${step}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Dynamic Signage & Broadcast -->
        <div class="sim-section">
          <h4>📢 Automated Multilingual Emergency Broadcast Script</h4>
          <div class="broadcast-sim-box">
            <p><strong>Emergency Audio Script:</strong> "${res.emergencyBroadcast}"</p>
            <div class="script-meta">
              <span>🗣️ Auto-synthesized in 6 languages: EN, ES, FR, PT, DE, AR</span>
              <button class="btn-play-broadcast" onclick="genAI.speakText('${res.emergencyBroadcast}', 'en')">🔊 Test Audio Synthesis</button>
            </div>
          </div>
        </div>

        <!-- Volunteer Directives -->
        <div class="sim-section">
          <h4>🤝 Volunteer & Field Liaison Directives</h4>
          <div class="vol-directive-box">
            <p><strong>Field Order:</strong> ${res.volunteerDirective}</p>
          </div>
        </div>
      </div>
    `;
  }

  selectScenario(sc) {
    this.selectedScenario = sc;
    this.simulationResult = null;
    this.render();
  }

  runSimulation() {
    this.isSimulating = true;
    this.render();

    setTimeout(() => {
      this.simulationResult = genAI.runCrisisSimulation(this.selectedScenario, this.currentStadiumId);
      this.isSimulating = false;
      this.render();
    }, 800);
  }
}
