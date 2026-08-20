/**
 * NexusArena 2026 - Fan Companion Portal & Mobile Matchday Hub
 * Multilingual AI Concierge, Step-by-Step Wayfinding, Accessibility Hub, Concession Queues & Transit
 */

class FanCompanion {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentStadiumId = "metlife";
    this.currentLang = "en";
    this.userTicket = {
      match: "FIFA World Cup 2026 Final",
      teams: "🇦🇷 Argentina vs 🇫🇷 France",
      venue: "MetLife Stadium, NY/NJ",
      section: "114",
      row: "14",
      seat: "8",
      gate: "Gate C (East)",
      accessType: "Category 1 Standard (ADA Friendly)",
      qrCodeId: "FIFA-2026-FINAL-882193"
    };
    this.chatMessages = [
      {
        sender: "ai",
        title: "OmniAssist Matchday AI",
        text: "👋 Welcome to the FIFA World Cup 2026! I am your real-time stadium assistant. How can I help you have a seamless experience today?",
        badges: ["Multilingual Concierge", "Live Telemetry Connected"],
        speechText: "Welcome to the FIFA World Cup 2026! How can I help you today?"
      }
    ];
    this.audioCommentaryActive = false;
    this.selectedDietFilter = "all";
  }

  setStadium(stadiumId) {
    this.currentStadiumId = stadiumId;
    const stadium = STADIUMS_DATA[stadiumId] || STADIUMS_DATA.metlife;
    this.userTicket.venue = `${stadium.name}, ${stadium.city}`;
    this.userTicket.match = stadium.match.stage;
    this.userTicket.teams = `${stadium.match.teamA.flag} ${stadium.match.teamA.name} vs ${stadium.match.teamB.flag} ${stadium.match.teamB.name}`;
    this.render();
  }

  setLanguage(langCode) {
    this.currentLang = langCode;
    genAI.setLanguage(langCode);
    this.render();
  }

  render() {
    if (!this.container) return;
    const stadium = STADIUMS_DATA[this.currentStadiumId] || STADIUMS_DATA.metlife;

    this.container.innerHTML = `
      <div class="fan-portal-grid">
        <!-- Left Column: Match Ticket & Smart Navigation Controls -->
        <div class="fan-left-col">
          <!-- Digital Ticket Pass -->
          <div class="digital-ticket-card">
            <div class="ticket-top-ribbon">
              <span class="ticket-badge">🏆 OFFICIAL DIGITAL MATCH PASS</span>
              <span class="ticket-status-live"><span class="pulse-dot"></span> LIVE IN STADIUM</span>
            </div>
            <div class="ticket-body">
              <div class="ticket-match-header">
                <h3>${this.userTicket.teams}</h3>
                <span class="ticket-stage">${this.userTicket.match} • ${stadium.name}</span>
              </div>
              <div class="ticket-seating-grid">
                <div class="seat-box">
                  <span class="seat-lbl">SECTION</span>
                  <span class="seat-num">${this.userTicket.section}</span>
                </div>
                <div class="seat-box">
                  <span class="seat-lbl">ROW</span>
                  <span class="seat-num">${this.userTicket.row}</span>
                </div>
                <div class="seat-box">
                  <span class="seat-lbl">SEAT</span>
                  <span class="seat-num">${this.userTicket.seat}</span>
                </div>
                <div class="seat-box highlight-box">
                  <span class="seat-lbl">ENTRY GATE</span>
                  <span class="seat-num">${this.userTicket.gate}</span>
                </div>
              </div>

              <!-- Action Bar -->
              <div class="ticket-actions">
                <button class="btn-primary-action" onclick="fanCompanion.triggerSeatNavigation()">
                  📍 Guide Me to My Seat
                </button>
                <button class="btn-secondary-action" onclick="fanCompanion.triggerAccessibleRoute()">
                  ♿ Accessible Route
                </button>
              </div>
            </div>
          </div>

          <!-- Live Concessions & Shortest Queues -->
          <div class="fan-widget-card">
            <div class="widget-header">
              <div class="widget-title">
                <span class="widget-icon">🍔</span>
                <h4>Smart Concession Finder</h4>
              </div>
              <div class="diet-filter-pill-group">
                <button class="diet-pill ${this.selectedDietFilter === 'all' ? 'active' : ''}" onclick="fanCompanion.filterDiet('all')">All</button>
                <button class="diet-pill ${this.selectedDietFilter === 'halal' ? 'active' : ''}" onclick="fanCompanion.filterDiet('halal')">Halal</button>
                <button class="diet-pill ${this.selectedDietFilter === 'vegan' ? 'active' : ''}" onclick="fanCompanion.filterDiet('vegan')">Vegan</button>
                <button class="diet-pill ${this.selectedDietFilter === 'kosher' ? 'active' : ''}" onclick="fanCompanion.filterDiet('kosher')">Kosher</button>
              </div>
            </div>

            <div class="concessions-stream">
              ${this._renderConcessionsList(stadium)}
            </div>
          </div>

          <!-- Accessibility & Inclusion Hub -->
          <div class="fan-widget-card accessibility-card">
            <div class="widget-header">
              <div class="widget-title">
                <span class="widget-icon">♿</span>
                <h4>Universal Accessibility Hub</h4>
              </div>
              <span class="badge-accessible">FIFA Inclusivity Certified</span>
            </div>
            
            <div class="access-tools-grid">
              <!-- Live Audio Descriptive Commentary -->
              <div class="access-tool-item">
                <div class="access-tool-info">
                  <strong>🎙️ Live Audio Descriptive Commentary (ADC)</strong>
                  <p>Real-time play-by-play for visually impaired fans (Multi-language FM/Web stream).</p>
                </div>
                <button class="btn-listen-toggle ${this.audioCommentaryActive ? 'active' : ''}" onclick="fanCompanion.toggleAudioCommentary()">
                  ${this.audioCommentaryActive ? '⏹️ Stop Stream' : '▶️ Listen Live'}
                </button>
              </div>

              <!-- Sensory Room Locator -->
              <div class="access-tool-item">
                <div class="access-tool-info">
                  <strong>🧘 Sensory Calming Haven (Section 119)</strong>
                  <p>Soundproofed relaxation room with certified staff. Current noise: <strong>42 dB</strong> (Stadium: 104 dB).</p>
                </div>
                <button class="btn-secondary-sm" onclick="fanCompanion.triggerSensoryRoute()">
                  Map Route
                </button>
              </div>
            </div>
          </div>

          <!-- Smart Post-Match Egress Advisor -->
          <div class="fan-widget-card egress-card">
            <div class="widget-header">
              <div class="widget-title">
                <span class="widget-icon">🚇</span>
                <h4>Post-Match Smart Transit & Egress</h4>
              </div>
              <span class="badge-opt">AI Dynamic Scheduling</span>
            </div>
            <div class="egress-content">
              <div class="stagger-incentive-box">
                <div class="stagger-icon">🎁</div>
                <div class="stagger-text">
                  <strong>Beat the Rush Incentive</strong>
                  <p>Wait <strong>10 minutes</strong> at the Fan Plaza after final whistle to get <strong>0-minute express train boarding</strong> + 20% off at the FIFA Megastore!</p>
                </div>
                <button class="btn-claim-voucher" onclick="fanCompanion.claimStaggerVoucher()">Claim Fast Pass</button>
              </div>
              <div class="transit-times-list">
                ${stadium.transit.map(t => `
                  <div class="transit-time-row">
                    <span class="transit-mode">${t.mode}</span>
                    <span class="transit-next">Next in: <strong>${t.nextTrain || t.nextBus || '2m'}</strong></span>
                    <span class="transit-status badge-opt">${t.interval}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: OmniAssist Multilingual Conversational AI & Live HUD -->
        <div class="fan-right-col">
          <div class="omni-chat-wrapper">
            <!-- Chat Header -->
            <div class="chat-header">
              <div class="chat-bot-profile">
                <div class="bot-avatar">🤖</div>
                <div>
                  <div class="bot-name-row">
                    <h4>OmniAssist AI</h4>
                    <span class="bot-online-badge">ONLINE</span>
                  </div>
                  <span class="bot-sub">FIFA 2026 Multilingual Concierge</span>
                </div>
              </div>

              <!-- Language Picker -->
              <div class="chat-lang-picker">
                <select id="chat-lang-select" onchange="fanCompanion.changeChatLanguage(this.value)">
                  <option value="en" ${this.currentLang === 'en' ? 'selected' : ''}>🇺🇸 English</option>
                  <option value="es" ${this.currentLang === 'es' ? 'selected' : ''}>🇲🇽 Español</option>
                  <option value="fr" ${this.currentLang === 'fr' ? 'selected' : ''}>🇫🇷 Français</option>
                  <option value="pt" ${this.currentLang === 'pt' ? 'selected' : ''}>🇧🇷 Português</option>
                  <option value="de" ${this.currentLang === 'de' ? 'selected' : ''}>🇩🇪 Deutsch</option>
                  <option value="ar" ${this.currentLang === 'ar' ? 'selected' : ''}>🇸🇦 العربية</option>
                  <option value="ja" ${this.currentLang === 'ja' ? 'selected' : ''}>🇯🇵 日本語</option>
                </select>
              </div>
            </div>

            <!-- Quick Action Prompts -->
            <div class="quick-prompts-bar">
              <button class="prompt-chip" onclick="fanCompanion.sendQuickPrompt('Where is the nearest halal or vegan food with the shortest line?')">
                🍔 Shortest Line Food
              </button>
              <button class="prompt-chip" onclick="fanCompanion.sendQuickPrompt('Guide me to Section 114 from Gate C with wheelchair accessibility')">
                ♿ Accessible Route
              </button>
              <button class="prompt-chip" onclick="fanCompanion.sendQuickPrompt('How do I take the Metro or express shuttle after the match?')">
                🚇 Transit Egress
              </button>
              <button class="prompt-chip" onclick="fanCompanion.sendQuickPrompt('Where is the sensory calming quiet room?')">
                🧘 Sensory Room
              </button>
              <button class="prompt-chip" onclick="fanCompanion.sendQuickPrompt('What is the current match score and latest goal details?')">
                ⚽ Live Match Info
              </button>
            </div>

            <!-- Chat Message Thread -->
            <div id="fan-chat-messages" class="chat-messages-scroll">
              ${this._renderChatMessages()}
            </div>

            <!-- Chat Input Bar -->
            <div class="chat-input-container">
              <input type="text" id="fan-chat-input" placeholder="Ask anything: food lines, gate directions, sensory room, transit..." onkeydown="fanCompanion.handleInputKey(event)" />
              <button class="chat-mic-btn" title="Voice Input" onclick="fanCompanion.triggerVoiceInput()">🎙️</button>
              <button class="chat-send-btn" onclick="fanCompanion.sendMessage()">
                <span>Send</span> ➔
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    this._scrollToBottom();
  }

  _renderConcessionsList(stadium) {
    let list = stadium.concessions;
    if (this.selectedDietFilter === "halal") {
      list = list.filter(c => c.dietary.some(d => d.toLowerCase().includes("halal")));
    } else if (this.selectedDietFilter === "vegan") {
      list = list.filter(c => c.dietary.some(d => d.toLowerCase().includes("vegan") || d.toLowerCase().includes("plant")));
    } else if (this.selectedDietFilter === "kosher") {
      list = list.filter(c => c.dietary.some(d => d.toLowerCase().includes("kosher")));
    }

    if (list.length === 0) list = stadium.concessions;

    return list.map(c => `
      <div class="concession-item">
        <div class="c-info">
          <div class="c-top">
            <span class="c-name">${c.name}</span>
            <span class="c-rating">⭐ ${c.rating}</span>
          </div>
          <div class="c-sub">${c.level} (Near Sec ${c.nearSection}) • ${c.bestItem}</div>
          <div class="c-diet-tags">
            ${c.dietary.map(d => `<span class="diet-tag">${d}</span>`).join('')}
          </div>
        </div>
        <div class="c-queue-col">
          <div class="c-wait-time ${c.waitTime <= 3 ? 'text-neon' : c.waitTime <= 6 ? 'text-gold' : 'text-coral'}">
            ⏱️ ${c.waitTime} min
          </div>
          <button class="btn-order-pickup" onclick="fanCompanion.quickOrderPickup('${c.name}')">Pre-Order</button>
        </div>
      </div>
    `).join('');
  }

  _renderChatMessages() {
    return this.chatMessages.map((msg, idx) => {
      const isAI = msg.sender === "ai";
      const formattedContent = msg.text.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

      return `
        <div class="chat-bubble-row ${isAI ? 'bubble-ai' : 'bubble-user'}">
          <div class="chat-bubble">
            ${isAI ? `
              <div class="bubble-header">
                <span class="bubble-title">${msg.title || 'OmniAssist'}</span>
                <button class="btn-speech-play" onclick="fanCompanion.playSpeech(${idx})" title="Listen to audio">
                  🔊 Listen
                </button>
              </div>
            ` : ''}
            <div class="bubble-text">${formattedContent}</div>
            ${msg.badges ? `
              <div class="bubble-badges">
                ${msg.badges.map(b => `<span class="badge-chip">${b}</span>`).join('')}
              </div>
            ` : ''}
            ${msg.action ? `
              <div class="bubble-action-row">
                <button class="btn-bubble-action" onclick="fanCompanion.executeAction('${msg.action.type}', '${msg.action.target || ''}')">
                  ${msg.action.label}
                </button>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  filterDiet(diet) {
    this.selectedDietFilter = diet;
    this.render();
  }

  triggerSeatNavigation() {
    if (window.stadiumTwin) {
      window.stadiumTwin.setRoute("gate_c", "sec_114", "standard");
    }
    this.addChatMessage({
      sender: "ai",
      title: "Wayfinding Navigation Active",
      text: "📍 **Step-by-Step Route to Section 114** is now displayed on the 2.5D Stadium Twin above!\n\n1. Ingress at **Gate C**.\n2. Proceed 30m straight and take **Escalator B** to Concourse Level 100.\n3. Turn right past Section 112; Portal 114 will be on your left.",
      speechText: "Step-by-step route to Section 114 is active. Enter through Gate C and proceed to Concourse Level 100."
    });
  }

  triggerAccessibleRoute() {
    if (window.stadiumTwin) {
      window.stadiumTwin.setRoute("gate_c", "sec_114", "accessible");
    }
    this.addChatMessage({
      sender: "ai",
      title: "Universal Step-Free Route Active",
      text: "♿ **Accessible Step-Free Navigation Active**:\n\n1. Enter via **Gate C ADA Priority Lane** (Zero wait).\n2. Take **Priority Elevator 1** (staffed) to Concourse Level 100.\n3. Accessible seating platform is located at Row 14 with wide companion aisles.",
      badges: ["ADA Ramp Route", "Staff Assisted", "Elevator Priority"],
      speechText: "Accessible step free route is now displayed on the map, using Priority Elevator 1."
    });
  }

  triggerSensoryRoute() {
    if (window.stadiumTwin) {
      window.stadiumTwin.setRoute("gate_c", "sensory", "sensory");
    }
    this.addChatMessage({
      sender: "ai",
      title: "Sensory Calming Haven Route Active",
      text: "🧘 **Sensory Calming Room (Section 119)** route is now plotted on your map.\n\n• Current occupancy: 4 / 15 seats\n• Ambient noise: 42 dB (Low)\n• Free sensory bags (noise cancelling headphones & fidget tools) available upon arrival.",
      badges: ["Quiet Haven", "Trained Liaisons Available"],
      speechText: "Sensory Calming Haven route is active. The room is at Section 119 with low occupancy."
    });
  }

  toggleAudioCommentary() {
    this.audioCommentaryActive = !this.audioCommentaryActive;
    if (this.audioCommentaryActive) {
      genAI.speakText("Connected to FIFA Live Audio Descriptive Commentary stream in English. Match action 72nd minute.", "en");
    } else {
      genAI.stopSpeaking();
    }
    this.render();
  }

  claimStaggerVoucher() {
    alert("🎉 Voucher Claimed!\n\nYour Express Post-Match Metro Fast Pass is confirmed for departure at +15 mins post-match.\n\nEnjoy 20% discount at the FIFA Official Megastore in the Fan Plaza while you wait!");
  }

  quickOrderPickup(vendorName) {
    alert(`✅ Mobile Order Placed with ${vendorName}!\n\nExpress Pickup Code: #FIFA-${Math.floor(1000 + Math.random() * 9000)}\nEstimated ready time: 4 minutes.\nHead directly to the Mobile Pickup window!`);
  }

  async sendMessage() {
    const input = document.getElementById("fan-chat-input");
    if (!input || !input.value.trim()) return;

    const userText = input.value.trim();
    input.value = "";

    // Add user message
    this.chatMessages.push({
      sender: "user",
      text: userText
    });
    this.render();

    // Show typing state then fetch AI response
    const response = await genAI.processFanQuery(userText, this.currentStadiumId, this.userTicket);

    this.chatMessages.push({
      sender: "ai",
      title: response.title,
      text: response.content,
      badges: response.badges,
      action: response.action,
      speechText: response.speechText
    });

    this.render();

    // Trigger action automatically if relevant
    if (response.action) {
      this.executeAction(response.action.type, response.action.target);
    }
  }

  handleInputKey(e) {
    if (e.key === "Enter") {
      this.sendMessage();
    }
  }

  sendQuickPrompt(promptText) {
    const input = document.getElementById("fan-chat-input");
    if (input) {
      input.value = promptText;
      this.sendMessage();
    }
  }

  triggerVoiceInput() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Voice speech recognition is active. You can type or use the quick chips on this browser!");
      return;
    }

    try {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRec();
      recognition.lang = this.currentLang === 'es' ? 'es-MX' : this.currentLang === 'fr' ? 'fr-FR' : 'en-US';
      recognition.start();

      const input = document.getElementById("fan-chat-input");
      if (input) input.placeholder = "🎙️ Listening to your question...";

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (input) {
          input.value = transcript;
          this.sendMessage();
        }
      };
    } catch (e) {
      console.warn(e);
    }
  }

  addChatMessage(msg) {
    this.chatMessages.push(msg);
    this.render();
  }

  playSpeech(index) {
    const msg = this.chatMessages[index];
    if (msg && (msg.speechText || msg.text)) {
      genAI.speakText(msg.speechText || msg.text, this.currentLang);
    }
  }

  changeChatLanguage(lang) {
    this.setLanguage(lang);
  }

  executeAction(actionType, target) {
    if (actionType === "DRAW_SEAT_ROUTE") {
      this.triggerSeatNavigation();
    } else if (actionType === "DRAW_ACCESSIBLE_ROUTE") {
      this.triggerAccessibleRoute();
    } else if (actionType === "NAV_SENSORY") {
      this.triggerSensoryRoute();
    } else if (actionType === "TRIGGER_SOS") {
      alert("🚨 PRIORITY SOS DISPATCHED!\n\nOperations Command and Section 133 Paramedic Lead have received your geolocation. Stand by, a staff escort is approaching your aisle.");
    }
  }

  _scrollToBottom() {
    setTimeout(() => {
      const el = document.getElementById("fan-chat-messages");
      if (el) el.scrollTop = el.scrollHeight;
    }, 50);
  }
}
