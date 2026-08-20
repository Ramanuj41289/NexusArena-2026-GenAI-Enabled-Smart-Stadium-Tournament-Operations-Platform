/**
 * NexusArena 2026 - Operations Command & Decision Support Center
 * Real-Time Incident Stream, Autonomous SOP Generator, Volunteer Dispatcher & ESG Telemetry
 */

class OperationsCenter {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentStadiumId = "metlife";
    this.incidents = [...INITIAL_INCIDENTS];
    this.volunteers = [...VOLUNTEERS_ROSTER];
    this.activeSOPModal = null;
    this.selectedIncidentFilter = "all";
  }

  setStadium(stadiumId) {
    this.currentStadiumId = stadiumId;
    this.render();
  }

  render() {
    if (!this.container) return;
    const stadium = STADIUMS_DATA[this.currentStadiumId] || STADIUMS_DATA.metlife;

    const filteredIncidents = this.incidents.filter(inc => {
      if (this.selectedIncidentFilter === "all") return true;
      return inc.category.toLowerCase().includes(this.selectedIncidentFilter);
    });

    this.container.innerHTML = `
      <div class="ops-dashboard-grid">
        <!-- Top Row: Real-Time High-Level Command Metrics -->
        <div class="ops-kpi-bar">
          <div class="kpi-card">
            <div class="kpi-icon text-neon">👥</div>
            <div class="kpi-details">
              <span class="kpi-lbl">Current Ingress / Attendance</span>
              <span class="kpi-val">${stadium.currentAttendance.toLocaleString()} <small>/ ${stadium.capacity.toLocaleString()}</small></span>
              <span class="kpi-trend text-neon">▲ 98.7% Capacity</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon text-coral">🚨</div>
            <div class="kpi-details">
              <span class="kpi-lbl">Active AI Incident Alerts</span>
              <span class="kpi-val">${this.incidents.filter(i => i.status === 'Active').length} Active</span>
              <span class="kpi-trend text-coral">Avg Resolution: 4.2 mins</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon text-gold">⚡</div>
            <div class="kpi-details">
              <span class="kpi-lbl">Clean Energy & Solar Gen</span>
              <span class="kpi-val">${stadium.sustainability.solarGenerationKw} kW</span>
              <span class="kpi-trend text-gold">${stadium.sustainability.renewablePercentage}% Clean Powered</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon text-cyan">🌱</div>
            <div class="kpi-details">
              <span class="kpi-lbl">Food Surplus Diverted</span>
              <span class="kpi-val">${stadium.sustainability.foodWasteDivertedKg} kg</span>
              <span class="kpi-trend text-neon">~2,840 Meals to Food Banks</span>
            </div>
          </div>
        </div>

        <!-- Main Middle Grid: Incident Feed & SOP Copilot (Left) vs Gate Telemetry & Volunteer Dispatch (Right) -->
        <div class="ops-main-columns">
          <!-- Left: Incident Stream & GenAI Autonomous Triage -->
          <div class="ops-panel-card incident-panel">
            <div class="panel-header">
              <div class="panel-title">
                <span class="panel-icon">🚨</span>
                <div>
                  <h3>Live Incident Stream & GenAI Triage</h3>
                  <span class="panel-sub">Computer Vision & Sensor Anomaly Stream</span>
                </div>
              </div>
              <div class="incident-filter-pills">
                <button class="inc-pill ${this.selectedIncidentFilter === 'all' ? 'active' : ''}" onclick="operationsCenter.filterIncidents('all')">All</button>
                <button class="inc-pill ${this.selectedIncidentFilter === 'crowd' ? 'active' : ''}" onclick="operationsCenter.filterIncidents('crowd')">Crowd</button>
                <button class="inc-pill ${this.selectedIncidentFilter === 'medical' ? 'active' : ''}" onclick="operationsCenter.filterIncidents('medical')">Medical</button>
                <button class="inc-pill ${this.selectedIncidentFilter === 'security' ? 'active' : ''}" onclick="operationsCenter.filterIncidents('security')">Security</button>
              </div>
            </div>

            <!-- Incident List -->
            <div class="incidents-scroll-list">
              ${filteredIncidents.map(inc => this._renderIncidentItem(inc, stadium)).join('')}
            </div>

            <!-- Add Incident Bar -->
            <div class="add-incident-bar">
              <button class="btn-create-incident" onclick="operationsCenter.openNewIncidentPrompt()">
                ➕ Simulate / Report Operational Anomaly
              </button>
            </div>
          </div>

          <!-- Right Column: Volunteer Dispatcher & Gate Throughput -->
          <div class="ops-right-stack">
            <!-- Live Gate Queues & Ingress Flow -->
            <div class="ops-panel-card gate-telemetry-panel">
              <div class="panel-header">
                <div class="panel-title">
                  <span class="panel-icon">🚪</span>
                  <h4>Gate Throughput & Queue Wait Times</h4>
                </div>
                <span class="badge-opt">Live Optical Turnstiles</span>
              </div>
              <div class="gates-metrics-grid">
                ${stadium.gates.map(g => `
                  <div class="gate-metric-box ${g.status === 'critical' ? 'gate-crit-box' : g.status === 'surge' ? 'gate-surge-box' : ''}">
                    <div class="g-name-row">
                      <strong>${g.name}</strong>
                      <span class="g-badge ${g.status === 'critical' ? 'badge-crit' : g.status === 'surge' ? 'badge-gold' : 'badge-opt'}">
                        ${g.waitTime}
                      </span>
                    </div>
                    <div class="g-details">
                      <span>Throughput: <strong>${g.throughput} fans/min</strong></span>
                      <span>${g.accessibility ? '♿ ADA Step-Free' : 'Standard'}</span>
                    </div>
                    <!-- Throughput Bar -->
                    <div class="progress-bar-bg">
                      <div class="progress-bar-fill ${g.status === 'critical' ? 'bg-coral' : g.status === 'surge' ? 'bg-gold' : 'bg-neon'}" 
                           style="width: ${Math.min(100, (g.throughput / 350) * 100)}%"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Smart Volunteer & Multilingual Staff Dispatcher -->
            <div class="ops-panel-card volunteer-panel">
              <div class="panel-header">
                <div class="panel-title">
                  <span class="panel-icon">🤝</span>
                  <h4>Multilingual Volunteer AI Dispatcher</h4>
                </div>
                <button class="btn-auto-dispatch" onclick="operationsCenter.autoDispatchVolunteers()">
                  ⚡ AI Auto-Rebalance
                </button>
              </div>

              <div class="volunteers-list">
                ${this.volunteers.map(v => `
                  <div class="volunteer-row">
                    <div class="v-avatar">👤</div>
                    <div class="v-info">
                      <div class="v-name-row">
                        <strong>${v.name}</strong>
                        <span class="v-status ${v.status === 'Available' ? 'badge-opt' : 'badge-gold'}">${v.status}</span>
                      </div>
                      <div class="v-langs">
                        🗣️ ${v.languages.map(l => `<span class="lang-tag">${l}</span>`).join('')}
                      </div>
                      <div class="v-loc">📍 Location: <em>${v.location}</em> • ${v.specialty}</div>
                    </div>
                    <div class="v-actions">
                      <button class="btn-v-task" onclick="operationsCenter.taskVolunteer('${v.id}')">Task</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- ESG & Live Sustainability Telemetry -->
            <div class="ops-panel-card esg-panel">
              <div class="panel-header">
                <div class="panel-title">
                  <span class="panel-icon">🌍</span>
                  <h4>Tournament ESG & Smart Grid Optimization</h4>
                </div>
                <span class="badge-opt">ISO 20121 Compliant</span>
              </div>
              <div class="esg-metrics-grid">
                <div class="esg-stat-box">
                  <span class="esg-lbl">Grid Renewable Ratio</span>
                  <span class="esg-val text-neon">${stadium.sustainability.renewablePercentage}%</span>
                  <p class="esg-sub">Solar array: ${stadium.sustainability.solarGenerationKw} kW</p>
                </div>
                <div class="esg-stat-box">
                  <span class="esg-lbl">Fan Low-Carbon Transit</span>
                  <span class="esg-val text-cyan">${stadium.sustainability.publicTransitRatio}</span>
                  <p class="esg-sub">Avoided ~${stadium.sustainability.carbonOffsetTonnes}t CO2 today</p>
                </div>
                <div class="esg-stat-box">
                  <span class="esg-lbl">Food Bank Redistribution</span>
                  <span class="esg-val text-gold">${stadium.sustainability.foodWasteDivertedKg} kg</span>
                  <p class="esg-sub">Zero-landfill organic waste protocol</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- GenAI SOP Modal Layer -->
      ${this.activeSOPModal ? this._renderSOPModalHTML() : ''}
    `;
  }

  _renderIncidentItem(inc, stadium) {
    const isCrit = inc.severity === "Critical";
    const isHigh = inc.severity === "High";
    const badgeClass = isCrit ? "badge-crit" : isHigh ? "badge-coral" : "badge-gold";

    return `
      <div class="incident-card ${isCrit ? 'inc-crit-border' : ''}">
        <div class="inc-header">
          <div class="inc-title-col">
            <span class="inc-time">${inc.time}</span>
            <strong class="inc-title">${inc.title}</strong>
          </div>
          <div class="inc-badges">
            <span class="badge-tag ${badgeClass}">${inc.severity.toUpperCase()}</span>
            <span class="badge-tag badge-dark">${inc.category}</span>
          </div>
        </div>

        <div class="inc-body">
          <p class="inc-desc">${inc.summary}</p>
          <div class="inc-meta-row">
            <span>📍 Zone: <strong>${inc.zone}</strong></span>
            <span>👁️ CCTV AI Anomaly Score: <strong class="text-neon">${inc.cctvAnomalyScore}</strong></span>
            <span>Status: <strong class="${inc.status === 'Active' ? 'text-coral' : 'text-neon'}">${inc.status}</strong></span>
          </div>
        </div>

        <div class="inc-footer-actions">
          <button class="btn-genai-sop" onclick="operationsCenter.generateSOP('${inc.id}')">
            ✨ GenAI Action Protocol & SOP
          </button>
          <button class="btn-resolve-inc" onclick="operationsCenter.resolveIncident('${inc.id}')">
            ✓ ${inc.status === 'Active' ? 'Deploy & Resolve' : 'Resolved'}
          </button>
        </div>
      </div>
    `;
  }

  _renderSOPModalHTML() {
    const sop = this.activeSOPModal;
    return `
      <div class="sop-modal-backdrop" onclick="operationsCenter.closeSOPModal(event)">
        <div class="sop-modal-card" onclick="event.stopPropagation()">
          <div class="sop-modal-header">
            <div class="sop-m-title">
              <span class="sop-badge">✨ AUTONOMOUS GenAI INCIDENT RESOLUTION COPILOT</span>
              <h3>Standard Operating Procedure (SOP) — ${sop.priorityLevel}</h3>
              <span class="sop-time">Generated at ${sop.generatedAt} • Target: ${sop.targetZone}</span>
            </div>
            <button class="btn-close-modal" onclick="operationsCenter.closeSOPModal()">✖</button>
          </div>

          <div class="sop-modal-body">
            <!-- 4-Step Action Checklist -->
            <div class="sop-section">
              <h4>📋 Standard Operating Procedure Checklist</h4>
              <div class="sop-checklist">
                ${sop.steps.map((step, idx) => `
                  <div class="sop-step-item">
                    <span class="step-idx">${idx + 1}</span>
                    <span class="step-text">${step}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Multi-Agency Allocation -->
            <div class="sop-section">
              <h4>🏛️ Multi-Agency Assigned Units</h4>
              <div class="agency-pill-group">
                ${sop.agencies.map(a => `<span class="agency-pill">${a}</span>`).join('')}
              </div>
            </div>

            <!-- Dynamic Signage & Multilingual Broadcast -->
            <div class="sop-section">
              <h4>📢 Dynamic Signage & Broadcast Script</h4>
              <div class="broadcast-box">
                <div class="broadcast-lang-row">
                  <strong>🇺🇸 EN:</strong> <span>${sop.multilingualBroadcast.en}</span>
                </div>
                <div class="broadcast-lang-row">
                  <strong>🇲🇽 ES:</strong> <span>${sop.multilingualBroadcast.es}</span>
                </div>
                <div class="broadcast-lang-row">
                  <strong>🇫🇷 FR:</strong> <span>${sop.multilingualBroadcast.fr}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="sop-modal-footer">
            <button class="btn-broadcast-signage" onclick="operationsCenter.pushToStadiumSignage()">
              📡 Broadcast to 840 Concourse Displays
            </button>
            <button class="btn-dispatch-units" onclick="operationsCenter.confirmSOPDispatch()">
              🚀 Dispatch Assigned Units (ETA 3 mins)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  filterIncidents(cat) {
    this.selectedIncidentFilter = cat;
    this.render();
  }

  generateSOP(incidentId) {
    const incident = this.incidents.find(i => i.id === incidentId);
    if (!incident) return;

    const stadium = STADIUMS_DATA[this.currentStadiumId] || STADIUMS_DATA.metlife;
    const sop = genAI.generateIncidentSOP(incident, stadium);
    this.activeSOPModal = sop;
    this.render();
  }

  closeSOPModal(e) {
    this.activeSOPModal = null;
    this.render();
  }

  resolveIncident(incidentId) {
    const inc = this.incidents.find(i => i.id === incidentId);
    if (inc) {
      inc.status = inc.status === "Active" ? "Resolved" : "Active";
      this.render();
    }
  }

  autoDispatchVolunteers() {
    this.volunteers.forEach((v, idx) => {
      v.status = idx % 2 === 0 ? "Assigned" : "Available";
    });
    alert("⚡ GenAI Volunteer Optimization Complete!\n\n• 4 Multilingual liaisons dispatched to Gate B ingress line.\n• 2 Spanish-fluent volunteers stationed at South Stand Concourse.\n• Average queue wait predicted to drop by 45% in 8 minutes.");
    this.render();
  }

  taskVolunteer(volId) {
    const v = this.volunteers.find(x => x.id === volId);
    if (v) {
      const targetZone = prompt(`Assign ${v.name} (${v.languages.join(', ')}) to a location:`, "Gate B Ingress Relief");
      if (targetZone) {
        v.location = targetZone;
        v.status = "Assigned";
        this.render();
      }
    }
  }

  pushToStadiumSignage() {
    alert("📡 STADIUM SIGNAGE OVERRIDE BROADCASTED!\n\nDynamic direction arrows and multilingual emergency guidelines pushed to all 840 stadium LED ribbon boards and exterior plaza screens.");
    this.closeSOPModal();
  }

  confirmSOPDispatch() {
    alert("🚀 DISPATCH CONFIRMED!\n\nField units, local EMT, and volunteer teams have acknowledged the SOP protocol on their handheld radios and tablets.");
    this.closeSOPModal();
  }

  openNewIncidentPrompt() {
    const title = prompt("Enter Incident or Anomaly Title:", "Concourse Level 2 Restroom Queue Spike");
    if (!title) return;
    const category = prompt("Category (Crowd Control, Medical, Security, Facilities):", "Crowd Control");
    const zone = prompt("Target Zone / Section:", "Concourse 200 (East)");

    const newInc = {
      id: "inc-" + Date.now().toString().slice(-4),
      time: "74:10",
      stadium: this.currentStadiumId,
      title: title,
      category: category || "Crowd Control",
      severity: "High",
      zone: zone || "East Stand",
      cctvAnomalyScore: "91%",
      summary: `Automated Vision AI detected crowd density anomaly at ${zone}. Fan ingress exceeds standard threshold.`,
      status: "Active",
      recommendedAction: "Trigger GenAI SOP for automated volunteer line-splitting and LED signage divert.",
      assignedStaff: ["Rapid Volunteer Sector 4"]
    };

    this.incidents.unshift(newInc);
    this.render();
  }

  showZoneDetails(zoneId) {
    // Scroll to or highlight zone telemetry
    console.log("Inspecting zone:", zoneId);
  }
}
