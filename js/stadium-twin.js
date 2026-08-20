/**
 * NexusArena 2026 - Stadium Digital Twin & Interactive Spatial Visualizer
 * Renders 2.5D SVG Stadium Layout, Dynamic Heatmaps, Wayfinding Paths, and Real-Time Zone Telemetry.
 */

class StadiumTwin {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentStadiumId = "metlife";
    this.activeLayer = "density"; // 'density', 'queues', 'security', 'accessibility'
    this.activeRoute = null; // null or { from: 'gate_c', to: 'sec_114', type: 'standard' | 'accessible' }
    this.selectedZoneId = null;
  }

  setStadium(stadiumId) {
    this.currentStadiumId = stadiumId;
    this.activeRoute = null;
    this.render();
  }

  setLayer(layerName) {
    this.activeLayer = layerName;
    this.render();
  }

  setRoute(fromGate, toTarget, type = "standard") {
    this.activeRoute = { from: fromGate, to: toTarget, type };
    this.render();
  }

  clearRoute() {
    this.activeRoute = null;
    this.render();
  }

  selectZone(zoneId) {
    this.selectedZoneId = zoneId;
    this.render();
    if (window.operationsCenter) {
      window.operationsCenter.showZoneDetails(zoneId);
    }
  }

  render() {
    if (!this.container) return;
    const stadium = STADIUMS_DATA[this.currentStadiumId] || STADIUMS_DATA.metlife;

    const heatmapColor = (density) => {
      if (density >= 99) return "rgba(255, 75, 75, 0.45)";
      if (density >= 90) return "rgba(255, 170, 0, 0.35)";
      if (density >= 60) return "rgba(0, 245, 155, 0.25)";
      return "rgba(0, 212, 255, 0.20)";
    };

    const isMetLife = this.currentStadiumId === "metlife";
    const isAzteca = this.currentStadiumId === "azteca";

    this.container.innerHTML = `
      <div class="stadium-twin-wrapper">
        <!-- Stadium Controls & Layer Toggles -->
        <div class="stadium-hud-bar">
          <div class="hud-left">
            <span class="hud-tag live-badge"><span class="pulse-dot"></span> LIVE TWIN</span>
            <span class="hud-venue-name">${stadium.name}</span>
            <span class="hud-dim-text">Capacity: ${stadium.capacity.toLocaleString()} | Attending: <strong>${stadium.currentAttendance.toLocaleString()}</strong> (${((stadium.currentAttendance / stadium.capacity)*100).toFixed(1)}%)</span>
          </div>
          <div class="hud-layer-buttons">
            <button class="layer-btn ${this.activeLayer === 'density' ? 'active' : ''}" onclick="stadiumTwin.setLayer('density')">🔥 Crowd Density</button>
            <button class="layer-btn ${this.activeLayer === 'queues' ? 'active' : ''}" onclick="stadiumTwin.setLayer('queues')">⏱️ Gate Queues</button>
            <button class="layer-btn ${this.activeLayer === 'accessibility' ? 'active' : ''}" onclick="stadiumTwin.setLayer('accessibility')">♿ Accessibility</button>
            <button class="layer-btn ${this.activeLayer === 'security' ? 'active' : ''}" onclick="stadiumTwin.setLayer('security')">🛡️ Security / CCTV</button>
          </div>
        </div>

        <!-- 2.5D SVG Stadium Map Canvas -->
        <div class="svg-map-container">
          <svg viewBox="0 0 1000 650" class="stadium-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <!-- Glowing stadium background filter -->
              <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <!-- Animated dash pattern for wayfinding -->
              <linearGradient id="route-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#00f59b" />
                <stop offset="100%" stop-color="#00d4ff" />
              </linearGradient>
              <linearGradient id="accessible-route-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffd000" />
                <stop offset="100%" stop-color="#ff8800" />
              </linearGradient>
              <!-- Pitch Grass Pattern -->
              <linearGradient id="pitch-turf" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#0e3d24" />
                <stop offset="50%" stop-color="#145231" />
                <stop offset="100%" stop-color="#0e3d24" />
              </linearGradient>
            </defs>

            <!-- Outer Stadium Rim / Plaza Ground -->
            <ellipse cx="500" cy="325" rx="460" ry="290" fill="#0c1220" stroke="#1f2c4a" stroke-width="3" />
            <ellipse cx="500" cy="325" rx="420" ry="260" fill="#080e1a" stroke="#162238" stroke-width="2" stroke-dasharray="6,4" />

            <!-- Dynamic Heatmap Zone Backgrounds -->
            <!-- North Stand -->
            <path d="M 200,160 Q 500,70 800,160 L 730,220 Q 500,150 270,220 Z" 
                  fill="${heatmapColor(stadium.zones[0]?.density || 95)}" 
                  class="stadium-zone-poly ${this.selectedZoneId === 'north_stand' ? 'zone-selected' : ''}" 
                  onclick="stadiumTwin.selectZone('north_stand')" />
            <text x="500" y="145" text-anchor="middle" class="zone-label">${stadium.zones[0]?.name || 'North Stand'}</text>
            <text x="500" y="165" text-anchor="middle" class="zone-sub">${stadium.zones[0]?.density || 98}% Density • ${stadium.zones[0]?.noise || '98 dB'}</text>

            <!-- South Stand -->
            <path d="M 200,490 Q 500,580 800,490 L 730,430 Q 500,500 270,430 Z" 
                  fill="${heatmapColor(stadium.zones[1]?.density || 99)}" 
                  class="stadium-zone-poly ${this.selectedZoneId === 'south_stand' ? 'zone-selected' : ''}" 
                  onclick="stadiumTwin.selectZone('south_stand')" />
            <text x="500" y="525" text-anchor="middle" class="zone-label">${stadium.zones[1]?.name || 'South Stand'}</text>
            <text x="500" y="545" text-anchor="middle" class="zone-sub">${stadium.zones[1]?.density || 100}% Density • ${stadium.zones[1]?.noise || '104 dB'}</text>

            <!-- West Stand / VIP -->
            <path d="M 170,190 Q 110,325 170,460 L 250,400 Q 210,325 250,250 Z" 
                  fill="${heatmapColor(stadium.zones[3]?.density || 96)}" 
                  class="stadium-zone-poly ${this.selectedZoneId === 'west_vip' ? 'zone-selected' : ''}" 
                  onclick="stadiumTwin.selectZone('west_vip')" />
            <text x="180" y="325" text-anchor="middle" class="zone-label" transform="rotate(-90, 180, 325)">${stadium.zones[3]?.name || 'West VIP'}</text>

            <!-- East Stand / Club -->
            <path d="M 830,190 Q 890,325 830,460 L 750,400 Q 790,325 750,250 Z" 
                  fill="${heatmapColor(stadium.zones[2]?.density || 97)}" 
                  class="stadium-zone-poly ${this.selectedZoneId === 'east_club' ? 'zone-selected' : ''}" 
                  onclick="stadiumTwin.selectZone('east_club')" />
            <text x="820" y="325" text-anchor="middle" class="zone-label" transform="rotate(90, 820, 325)">${stadium.zones[2]?.name || 'East Concourse'}</text>

            <!-- Inner Tier Ring (100 / 200 Level Divider) -->
            <ellipse cx="500" cy="325" rx="270" ry="165" fill="none" stroke="#253858" stroke-width="2" />
            <ellipse cx="500" cy="325" rx="210" ry="125" fill="#06120d" stroke="#00f59b" stroke-width="1.5" />

            <!-- Pitch (Grass Field) -->
            <rect x="340" y="240" width="320" height="170" rx="10" fill="url(#pitch-turf)" stroke="#3ade8b" stroke-width="2" />
            <!-- Pitch markings -->
            <line x1="500" y1="240" x2="500" y2="410" stroke="#ffffff" stroke-width="1.5" opacity="0.7" />
            <circle cx="500" cy="325" r="35" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.7" />
            <circle cx="500" cy="325" r="3" fill="#ffffff" opacity="0.9" />
            <rect x="340" y="280" width="45" height="90" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.7" />
            <rect x="615" y="280" width="45" height="90" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.7" />
            <!-- Live Ball Indicator -->
            <circle cx="530" cy="310" r="5" fill="#ffd000" class="pulsing-ball" />

            <!-- Gates & Outer Entry Portals -->
            <!-- Gate A (North) -->
            <g class="stadium-gate-node" onclick="stadiumTwin.selectGate('gate_a')">
              <circle cx="500" cy="45" r="16" fill="#111c30" stroke="#00f59b" stroke-width="2" />
              <text x="500" y="49" text-anchor="middle" class="gate-code">GA</text>
              <text x="500" y="22" text-anchor="middle" class="gate-sub">Gate A • 4m</text>
            </g>
            <!-- Gate B (North-East - Congested) -->
            <g class="stadium-gate-node" onclick="stadiumTwin.selectGate('gate_b')">
              <circle cx="760" cy="95" r="18" fill="#2d1215" stroke="#ff4b4b" stroke-width="2.5" class="pulsing-gate" />
              <text x="760" y="99" text-anchor="middle" class="gate-code" fill="#ff4b4b">GB</text>
              <text x="795" y="80" text-anchor="start" class="gate-sub gate-crit">Gate B • 16m ⚠️</text>
            </g>
            <!-- Gate C (East Transit Hub) -->
            <g class="stadium-gate-node" onclick="stadiumTwin.selectGate('gate_c')">
              <circle cx="940" cy="325" r="16" fill="#111c30" stroke="#00f59b" stroke-width="2" />
              <text x="940" y="329" text-anchor="middle" class="gate-code">GC</text>
              <text x="940" y="358" text-anchor="middle" class="gate-sub">Gate C • 7m</text>
            </g>
            <!-- Gate E (South Supporters) -->
            <g class="stadium-gate-node" onclick="stadiumTwin.selectGate('gate_e')">
              <circle cx="500" cy="605" r="18" fill="#2d1215" stroke="#ff4b4b" stroke-width="2.5" class="pulsing-gate" />
              <text x="500" y="609" text-anchor="middle" class="gate-code" fill="#ff4b4b">GE</text>
              <text x="500" y="635" text-anchor="middle" class="gate-sub gate-crit">Gate E • 22m ⚠️</text>
            </g>
            <!-- Gate G (West VIP) -->
            <g class="stadium-gate-node" onclick="stadiumTwin.selectGate('gate_g')">
              <circle cx="60" cy="325" r="16" fill="#111c30" stroke="#00d4ff" stroke-width="2" />
              <text x="60" y="329" text-anchor="middle" class="gate-code">GG</text>
              <text x="60" y="358" text-anchor="middle" class="gate-sub">Gate G • 2m</text>
            </g>

            <!-- Key POI Markers (Restrooms, Elevators, Medical, Sensory, Food) -->
            <!-- Priority Elevator at Gate C -->
            <g class="poi-marker" transform="translate(860, 290)">
              <circle cx="0" cy="0" r="12" fill="#ffd000" />
              <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="bold" fill="#000">🛗</text>
              <text x="0" y="-16" text-anchor="middle" class="poi-label">Elevator 1</text>
            </g>
            <!-- Sensory Calming Room at Sec 119 -->
            <g class="poi-marker" transform="translate(310, 190)">
              <circle cx="0" cy="0" r="12" fill="#a855f7" />
              <text x="0" y="4" text-anchor="middle" font-size="11" fill="#fff">🧘</text>
              <text x="0" y="-16" text-anchor="middle" class="poi-label">Sensory Room</text>
            </g>
            <!-- First Aid Medical Suite at Sec 133 -->
            <g class="poi-marker" transform="translate(690, 430)">
              <circle cx="0" cy="0" r="12" fill="#ff4b4b" />
              <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">➕</text>
              <text x="0" y="24" text-anchor="middle" class="poi-label">Medical Suite</text>
            </g>
            <!-- Fast Halal/Vegan Concession at Sec 114 -->
            <g class="poi-marker" transform="translate(730, 240)">
              <circle cx="0" cy="0" r="12" fill="#00f59b" />
              <text x="0" y="4" text-anchor="middle" font-size="11" fill="#000">🍔</text>
              <text x="0" y="-16" text-anchor="middle" class="poi-label">Concession 114</text>
            </g>

            <!-- Dynamic Active Wayfinding Path Overlay -->
            ${this._renderActiveRouteSVG()}
          </svg>
        </div>

        <!-- Real-time Selected Zone or Gate Telemetry Drawer -->
        <div id="stadium-telemetry-drawer" class="telemetry-drawer">
          ${this._renderSelectedZoneTelemetry(stadium)}
        </div>
      </div>
    `;
  }

  _renderActiveRouteSVG() {
    if (!this.activeRoute) return "";

    if (this.activeRoute.type === "accessible") {
      // Accessible route from Gate C to Elevator 1 to Section 114
      return `
        <g class="wayfinding-layer">
          <path d="M 940,325 L 860,290 L 780,260 L 730,240" 
                fill="none" stroke="url(#accessible-route-gradient)" stroke-width="5" 
                stroke-dasharray="8,6" class="animated-path" />
          <!-- Start Pin Gate C -->
          <circle cx="940" cy="325" r="7" fill="#ffd000" stroke="#fff" stroke-width="2" />
          <!-- Elevator waypoint -->
          <circle cx="860" cy="290" r="8" fill="#ffd000" stroke="#fff" stroke-width="2" />
          <!-- Destination Pin Section 114 -->
          <circle cx="730" cy="240" r="9" fill="#00f59b" stroke="#fff" stroke-width="2" class="destination-pulse" />
          <text x="730" y="215" text-anchor="middle" class="route-target-text">🎯 Section 114 (Wheelchair Accessible Route)</text>
        </g>
      `;
    } else if (this.activeRoute.target === "sensory" || this.activeRoute.type === "sensory") {
      // Route to Sensory Room
      return `
        <g class="wayfinding-layer">
          <path d="M 940,325 L 860,290 L 500,160 L 310,190" 
                fill="none" stroke="#a855f7" stroke-width="5" 
                stroke-dasharray="8,6" class="animated-path" />
          <circle cx="310" cy="190" r="9" fill="#a855f7" stroke="#fff" stroke-width="2" class="destination-pulse" />
          <text x="310" y="165" text-anchor="middle" class="route-target-text">🧘 Sensory Quiet Haven (3 min walk)</text>
        </g>
      `;
    } else {
      // Standard Route to Seat Section 114 from Gate C
      return `
        <g class="wayfinding-layer">
          <path d="M 940,325 L 820,280 L 730,240" 
                fill="none" stroke="url(#route-gradient)" stroke-width="5" 
                stroke-dasharray="8,6" class="animated-path" />
          <circle cx="940" cy="325" r="7" fill="#00d4ff" stroke="#fff" stroke-width="2" />
          <circle cx="730" cy="240" r="9" fill="#00f59b" stroke="#fff" stroke-width="2" class="destination-pulse" />
          <text x="730" y="215" text-anchor="middle" class="route-target-text">🎯 Your Seat: Section 114, Row 14, Seat 8</text>
        </g>
      `;
    }
  }

  _renderSelectedZoneTelemetry(stadium) {
    const zone = stadium.zones.find(z => z.id === this.selectedZoneId) || stadium.zones[0];
    const isCritical = zone.status === "critical";

    return `
      <div class="telemetry-card">
        <div class="t-header">
          <div class="t-title">
            <span class="t-icon">📡</span>
            <div>
              <h4>${zone.name}</h4>
              <span class="t-sub">${stadium.name} • Gate Access: ${zone.gate}</span>
            </div>
          </div>
          <span class="t-badge ${isCritical ? 'badge-crit' : 'badge-opt'}">${zone.status.toUpperCase()}</span>
        </div>
        <div class="t-stats-grid">
          <div class="t-stat">
            <span class="stat-label">Density / Capacity</span>
            <span class="stat-val">${zone.density}% (${zone.current.toLocaleString()} / ${zone.capacity.toLocaleString()})</span>
          </div>
          <div class="t-stat">
            <span class="stat-label">Acoustic Noise</span>
            <span class="stat-val">${zone.noise}</span>
          </div>
          <div class="t-stat">
            <span class="stat-label">Ambient Temp</span>
            <span class="stat-val">${zone.temp}</span>
          </div>
          <div class="t-stat">
            <span class="stat-label">CCTV Vision AI</span>
            <span class="stat-val text-neon">Normal Flow (94.8% sync)</span>
          </div>
        </div>
      </div>
    `;
  }

  selectGate(gateId) {
    const stadium = STADIUMS_DATA[this.currentStadiumId] || STADIUMS_DATA.metlife;
    const gate = stadium.gates.find(g => g.id === gateId);
    if (!gate) return;

    alert(`[Gate Telemetry: ${gate.name}]\n• Current Wait Time: ${gate.waitTime}\n• Throughput: ${gate.throughput} fans/min\n• Accessibility: ${gate.accessibility ? 'Step-Free ADA Enabled' : 'Standard Turnstiles'}\n• Status: ${gate.status.toUpperCase()}`);
  }
}
