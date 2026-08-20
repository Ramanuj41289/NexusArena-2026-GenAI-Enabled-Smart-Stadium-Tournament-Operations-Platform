/**
 * NexusArena 2026 - Master Application Controller
 * Manages global view switching, venue selector, live simulation loop, and top-level HUD.
 */

class NexusArenaApp {
  constructor() {
    this.currentView = "operations"; // 'operations', 'fan', 'simulator'
    this.currentStadiumId = "metlife";
    this.simulationInterval = null;
    this.matchMinute = 72;
    this.audioAlertsEnabled = true;

    // Sub-modules
    this.stadiumTwin = null;
    this.fanCompanion = null;
    this.operationsCenter = null;
    this.crisisSimulator = null;
  }

  init() {
    console.log("Initializing NexusArena 2026 Platform...");

    // Initialize sub-controllers
    this.stadiumTwin = new StadiumTwin("stadium-twin-container");
    window.stadiumTwin = this.stadiumTwin;

    this.operationsCenter = new OperationsCenter("operations-container");
    window.operationsCenter = this.operationsCenter;

    this.fanCompanion = new FanCompanion("fan-companion-container");
    window.fanCompanion = this.fanCompanion;

    this.crisisSimulator = new CrisisSimulator("simulator-container");
    window.crisisSimulator = this.crisisSimulator;

    // Render initial views
    this.updateStadium(this.currentStadiumId);
    this.switchView(this.currentView);
    this.startSimulationClock();

    console.log("NexusArena 2026 Ready.");
  }

  switchView(viewName) {
    this.currentView = viewName;

    // Update Tab Buttons
    document.querySelectorAll(".nav-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.view === viewName);
    });

    // Update Container Visibilities
    const opsEl = document.getElementById("operations-container");
    const fanEl = document.getElementById("fan-companion-container");
    const simEl = document.getElementById("simulator-container");
    const twinWrapper = document.getElementById("stadium-twin-section");

    if (opsEl) opsEl.style.display = viewName === "operations" ? "block" : "none";
    if (fanEl) fanEl.style.display = viewName === "fan" ? "block" : "none";
    if (simEl) simEl.style.display = viewName === "simulator" ? "block" : "none";

    // Re-render corresponding view
    if (viewName === "operations") {
      if (twinWrapper) twinWrapper.style.display = "block";
      this.stadiumTwin.render();
      this.operationsCenter.render();
    } else if (viewName === "fan") {
      if (twinWrapper) twinWrapper.style.display = "block";
      this.stadiumTwin.render();
      this.fanCompanion.render();
    } else if (viewName === "simulator") {
      if (twinWrapper) twinWrapper.style.display = "none";
      this.crisisSimulator.render();
    }
  }

  updateStadium(stadiumId) {
    this.currentStadiumId = stadiumId;
    const stadium = STADIUMS_DATA[stadiumId] || STADIUMS_DATA.metlife;

    // Update Top Header Info
    const matchBadge = document.getElementById("header-match-badge");
    if (matchBadge) {
      matchBadge.innerHTML = `
        <span class="match-flags">${stadium.match.teamA.flag} vs ${stadium.match.teamB.flag}</span>
        <strong>${stadium.match.teamA.code} ${stadium.match.teamA.score} - ${stadium.match.teamB.score} ${stadium.match.teamB.code}</strong>
        <span class="match-time-chip">${stadium.match.time} (${stadium.match.half})</span>
      `;
    }

    const weatherBadge = document.getElementById("header-weather-badge");
    if (weatherBadge) {
      weatherBadge.innerHTML = `🌡️ ${stadium.weather.temp} • ${stadium.weather.condition}`;
    }

    // Update submodules
    this.stadiumTwin.setStadium(stadiumId);
    this.operationsCenter.setStadium(stadiumId);
    this.fanCompanion.setStadium(stadiumId);
    this.crisisSimulator.setStadium(stadiumId);
  }

  startSimulationClock() {
    if (this.simulationInterval) clearInterval(this.simulationInterval);

    // Minor real-time tick every 8 seconds to simulate dynamic matchday telemetry
    this.simulationInterval = setInterval(() => {
      const stadium = STADIUMS_DATA[this.currentStadiumId];
      if (!stadium) return;

      // Slight crowd and gate flow fluctuation
      stadium.gates.forEach(g => {
        const delta = Math.floor(Math.random() * 9) - 4;
        g.throughput = Math.max(50, Math.min(360, g.throughput + delta));
      });

      // Update ticker or live badge
      const tickerText = document.getElementById("ticker-message");
      if (tickerText) {
        const notices = [
          `📢 Optical Turnstiles: 98.4% fast-pass throughput across all active perimeter gates.`,
          `🌱 ESG Live: Solar array providing 68% of clean electricity to stadium floodlights.`,
          `♿ Accessibility Hub: Sensory Calming Suite (Sec 119) and ADA Elevators operational with zero wait.`,
          `🍔 Concession Telemetry: Verde Organics (Sec 118) has lowest wait time (2 mins).`
        ];
        const randNotice = notices[Math.floor(Math.random() * notices.length)];
        tickerText.innerHTML = randNotice;
      }
    }, 9000);
  }
}

// Instantiate and initialize when DOM is ready
const app = new NexusArenaApp();
window.app = app;
document.addEventListener("DOMContentLoaded", () => {
  app.init();
});
