/**
 * NexusArena 2026 - GenAI Intelligence Engine
 * Powers OmniAssist Multilingual Concierge, Autonomous SOP Generator,
 * Computer Vision Crowd Anomaly Diagnostics, and Crisis "What-If" Simulation.
 */

class GenAIEngine {
  constructor() {
    this.currentLanguage = "en";
    this.speechSynthesis = window.speechSynthesis || null;
  }

  setLanguage(langCode) {
    this.currentLanguage = langCode;
  }

  /**
   * OmniAssist Natural Language Query Processor
   * Interprets user prompt, identifies intent, runs simulated tool calls, and returns rich structured response.
   */
  async processFanQuery(userQuery, stadiumId = "metlife", userTicket = null) {
    const stadium = STADIUMS_DATA[stadiumId] || STADIUMS_DATA.metlife;
    const queryLower = userQuery.toLowerCase().trim();
    
    // Simulate brief AI processing delay for realism
    await new Promise(resolve => setTimeout(resolve, 400));

    // 1. Accessibility & Wheelchair Routes
    if (queryLower.includes("wheelchair") || queryLower.includes("accessible") || queryLower.includes("ramp") || queryLower.includes("elevator") || queryLower.includes("sensory") || queryLower.includes("quiet")) {
      return this._handleAccessibilityQuery(queryLower, stadium);
    }

    // 2. Concessions, Food & Dietary (Halal, Vegan, Kosher, Fast)
    if (queryLower.includes("food") || queryLower.includes("eat") || queryLower.includes("drink") || queryLower.includes("halal") || queryLower.includes("vegan") || queryLower.includes("kosher") || queryLower.includes("burger") || queryLower.includes("beer") || queryLower.includes("water") || queryLower.includes("line") || queryLower.includes("queue")) {
      return this._handleConcessionQuery(queryLower, stadium);
    }

    // 3. Navigation / Seat Finding / Gate Directions
    if (queryLower.includes("seat") || queryLower.includes("section") || queryLower.includes("gate") || queryLower.includes("where is") || queryLower.includes("find my") || queryLower.includes("route") || queryLower.includes("restroom") || queryLower.includes("bathroom") || queryLower.includes("toilet")) {
      return this._handleNavigationQuery(queryLower, stadium, userTicket);
    }

    // 4. Transportation, Post-Match Egress, Metro, Shuttles
    if (queryLower.includes("transit") || queryLower.includes("metro") || queryLower.includes("train") || queryLower.includes("bus") || queryLower.includes("shuttle") || queryLower.includes("uber") || queryLower.includes("taxi") || queryLower.includes("rideshare") || queryLower.includes("leave") || queryLower.includes("exit") || queryLower.includes("egress") || queryLower.includes("parking")) {
      return this._handleTransitQuery(queryLower, stadium);
    }

    // 5. Match Intelligence & Tactical Recap
    if (queryLower.includes("score") || queryLower.includes("goal") || queryLower.includes("match") || queryLower.includes("who scored") || queryLower.includes("var") || queryLower.includes("foul") || queryLower.includes("card") || queryLower.includes("offside") || queryLower.includes("messi") || queryLower.includes("mbappe") || queryLower.includes("pulisic")) {
      return this._handleMatchQuery(queryLower, stadium);
    }

    // 6. Emergency / Lost Item / Medical SOS
    if (queryLower.includes("lost") || queryLower.includes("help") || queryLower.includes("emergency") || queryLower.includes("sick") || queryLower.includes("doctor") || queryLower.includes("hurt") || queryLower.includes("police") || queryLower.includes("security") || queryLower.includes("sos")) {
      return this._handleEmergencyQuery(queryLower, stadium);
    }

    // Default Contextual AI Response
    return this._handleGeneralQuery(userQuery, stadium);
  }

  _handleAccessibilityQuery(query, stadium) {
    const isSensory = query.includes("sensory") || query.includes("quiet") || query.includes("calm");
    if (isSensory) {
      const sensoryService = stadium.accessibilityServices.find(s => s.id.includes("1") || s.name.includes("Sensory") || s.name.includes("Calma"));
      return {
        type: "accessibility",
        intent: "SENSORY_ROOM_ROUTING",
        title: "Sensory Calming Room & Low-Noise Haven",
        speechText: `We have a dedicated Sensory Calming Room at ${sensoryService ? sensoryService.location : 'Level 2 Upper Concourse'}. It is currently open and has available space.`,
        content: `**${sensoryService?.name || 'Sensory Calming Suite'}** is located at **${sensoryService?.location || 'Section 119 Upper Mezzanine'}**.\n\n` +
                 `• **Current Status**: ${sensoryService?.status || 'Available'} (${sensoryService?.capacity || 'Low occupancy'})\n` +
                 `• **Features**: ${sensoryService?.features || 'Soundproofing, dimmed lighting, weighted lap pads, certified therapists'}\n` +
                 `• **Fastest Step-Free Route**: Take Priority Elevator 2 directly to Mezzanine Level. Dedicated escorts are ready at Gate C.`,
        badges: ["Quiet Zone", "Sensory Bags Available", "Step-Free Access"],
        action: { label: "Navigate to Sensory Room", type: "NAV_SENSORY" }
      };
    }

    const elevatorService = stadium.accessibilityServices.find(s => s.name.includes("Elevator") || s.name.includes("Accesibles") || s.name.includes("Ramps"));
    return {
      type: "accessibility",
      intent: "ACCESSIBLE_WAYFINDING",
      title: "Universal Step-Free & Wheelchair Navigation",
      speechText: `Step-free priority routes are active. Use Gate C or Gate G priority elevators for direct access to all concourse tiers.`,
      content: `Here is your optimized accessible pathway at **${stadium.name}**:\n\n` +
               `1. **Entry**: Enter through **Gate C (East)** or **Gate G (West)** equipped with wide ADA biometric scanners (0 min wait).\n` +
               `2. **Vertical Transit**: Use **Priority Express Elevator 1** (staff-assisted, wait time < 1 min).\n` +
               `3. **Accessible Restrooms**: Universal companion restrooms are situated adjacent to Sections 104, 118, and 220.\n` +
               `4. **Audio Guide**: Enable our Live Audio Descriptive Commentary stream on 98.5 FM or via this portal.`,
      badges: ["ADA Compliant", "Elevator Priority", "Audio Commentary Active"],
      action: { label: "Show Wheelchair Route on Map", type: "DRAW_ACCESSIBLE_ROUTE" }
    };
  }

  _handleConcessionQuery(query, stadium) {
    let filtered = stadium.concessions;
    let highlightDiet = "Recommended Concessions";

    if (query.includes("halal")) {
      filtered = stadium.concessions.filter(c => c.dietary.some(d => d.toLowerCase().includes("halal")));
      highlightDiet = "Halal Certified Vendors";
    } else if (query.includes("vegan") || query.includes("plant")) {
      filtered = stadium.concessions.filter(c => c.dietary.some(d => d.toLowerCase().includes("vegan") || d.toLowerCase().includes("plant")));
      highlightDiet = "100% Plant-Based & Vegan Options";
    } else if (query.includes("kosher")) {
      filtered = stadium.concessions.filter(c => c.dietary.some(d => d.toLowerCase().includes("kosher")));
      highlightDiet = "Kosher Certified Vendors";
    }

    const topVendor = (filtered.length > 0 ? filtered : stadium.concessions).sort((a, b) => a.waitTime - b.waitTime)[0];

    const concessionList = (filtered.length > 0 ? filtered : stadium.concessions).map(c => 
      `• **${c.name}** (${c.level} near Sec ${c.nearSection}) — ⏱️ **${c.waitTime} min wait** | ⭐ ${c.rating}\n  *Top Pick:* ${c.bestItem} (${c.dietary.join(', ')})`
    ).join("\n\n");

    return {
      type: "concession",
      intent: "SHORTEST_QUEUE_FOOD",
      title: `${highlightDiet} (Fastest Queue Times)`,
      speechText: `The shortest line near you is ${topVendor.name} with only a ${topVendor.waitTime} minute wait.`,
      content: `Based on real-time computer vision queue telemetry at **${stadium.name}**, here are the quickest options:\n\n${concessionList}`,
      badges: [`Shortest Queue: ${topVendor.waitTime} min`, topVendor.name, "Mobile Order Ready"],
      action: { label: `Guide Me to ${topVendor.name}`, type: "NAV_CONCESSION", target: topVendor.nearSection }
    };
  }

  _handleNavigationQuery(query, stadium, userTicket) {
    const defaultSection = userTicket?.section || "114";
    const defaultGate = userTicket?.gate || "Gate C";

    return {
      type: "navigation",
      intent: "WAYFINDING_ASSIST",
      title: `Personalized Wayfinding: Section ${defaultSection}`,
      speechText: `To reach Section ${defaultSection}, enter via ${defaultGate}, take Escalator B to Concourse Level 100, and turn right past Concession 2.`,
      content: `Here is your step-by-step smart routing to **Section ${defaultSection} (Row 14, Seat 8)**:\n\n` +
               `1. **Entry Point**: Ingress through **${defaultGate}** (Current wait time: 4 mins — Fast Lane).\n` +
               `2. **Concourse Level**: Ascend via **Escalator B (East Concourse)** to Concourse 100.\n` +
               `3. **Corridor Navigation**: Walk 45 meters North past the FIFA Official Store.\n` +
               `4. **Seat Portal**: Portal 114 is located immediately to the left of Concession 104.\n` +
               `5. **Restrooms & Water**: Closest water refill station is 15 meters on the right.`,
      badges: ["Optimal Route", "Estimated Walk: 3 mins", "Low Congestion"],
      action: { label: "Draw 3D Route on Stadium Map", type: "DRAW_SEAT_ROUTE" }
    };
  }

  _handleTransitQuery(query, stadium) {
    const transitOptions = stadium.transit.map(t => 
      `• **${t.mode}** → *${t.destination}*\n  Frequency: **${t.interval}** | Crowd: **${t.crowdLevel}** | Next departure: **${t.nextTrain || t.nextBus || 'Now'}**`
    ).join("\n\n");

    return {
      type: "transit",
      intent: "SMART_EGRESS_TRANSIT",
      title: "Smart Post-Match Egress & Transit Advisor",
      speechText: `For the quickest egress, our AI recommends the Meadowlands Express Shuttle or waiting 10 minutes in the Fan Plaza to skip peak Metro congestion.`,
      content: `Our GenAI transit synchronization engine optimizes your return trip to avoid crowd bottlenecks:\n\n${transitOptions}\n\n` +
               `💡 **GenAI Egress Recommendation**:\n` +
               `Leaving right at the final whistle has a peak queue of **35+ mins** at rail stations. ` +
               `Enjoy post-match highlights at the **FIFA Fan Plaza** for 12 minutes to receive a **staggered departure voucher** with 0-min express transit boarding!`,
      badges: ["Dynamic Staggering", "Zero-Carbon Transit", "Real-Time Schedule"],
      action: { label: "Reserve Staggered Transit Window", type: "RESERVE_EGRESS" }
    };
  }

  _handleMatchQuery(query, stadium) {
    const m = stadium.match;
    const recentEvent = m.events[m.events.length - 1];

    return {
      type: "match",
      intent: "LIVE_MATCH_TELEMETRY",
      title: `Live Match Intelligence: ${m.teamA.flag} ${m.teamA.code} ${m.teamA.score} - ${m.teamB.score} ${m.teamB.code} ${m.teamB.flag}`,
      speechText: `Current score at ${stadium.name} is ${m.teamA.name} ${m.teamA.score}, ${m.teamB.name} ${m.teamB.score} in the ${m.time} minute. Latest event: ${recentEvent.text}.`,
      content: `**${m.stage}** (${m.time} - ${m.half})\n\n` +
               `📊 **Scoreboard**: ${m.teamA.flag} **${m.teamA.name} ${m.teamA.score}** vs **${m.teamB.score} ${m.teamB.name}** ${m.teamB.flag}\n\n` +
               `⚡ **Match Timeline**:\n` +
               m.events.map(e => `• **${e.min}** — ${e.text}`).join("\n") + `\n\n` +
               `🧠 **GenAI Tactical Insight**: Expect a high-intensity final 15 minutes with tactical substitutions. South and North supporter stands are registering peak 104 dB acoustic volume!`,
      badges: ["Live Telemetry", `${m.time} Active`, "FIFA VAR Synced"],
      action: { label: "View Tactical Pitch Map", type: "VIEW_PITCH" }
    };
  }

  _handleEmergencyQuery(query, stadium) {
    return {
      type: "emergency",
      intent: "EMERGENCY_SOS_TRIAGE",
      title: "🚨 Priority Emergency & Immediate Assistance Hub",
      speechText: `Emergency assistance protocol engaged. Paramedics and venue security have been alerted to your quadrant.`,
      content: `**IMMEDIATE DECISION SUPPORT ENGAGED**\n\n` +
               `• **Your Estimated Zone**: Concourse 100 / Section 114\n` +
               `• **Nearest First Aid Suite**: Section 133 Medical Center (1.5 min walk)\n` +
               `• **Nearest Security Post**: Gate C Operations Desk (Officer Delgado on duty)\n` +
               `• **Emergency Hotline**: Call **911** or Stadium Dispatch **#FIFA2026** directly.\n\n` +
               `If you lost an item or family member, our Vision AI and Volunteer Network have registered this beacon.`,
      badges: ["High Priority", "EMT Notified", "Volunteer Dispatched"],
      action: { label: "Broadcast SOS Beacon to Venue Operations", type: "TRIGGER_SOS" }
    };
  }

  _handleGeneralQuery(query, stadium) {
    return {
      type: "general",
      intent: "GENERAL_ASSIST",
      title: `OmniAssist Concierge (${stadium.name})`,
      speechText: `Hello! I am your FIFA World Cup 2026 OmniAssist AI. I can help with directions, shortest concession queues, transit schedules, or accessibility.`,
      content: `Welcome to **${stadium.name}**! I am your dedicated GenAI Matchday Companion.\n\n` +
               `Here are quick things you can ask me:\n` +
               `• *"Where can I find halal or vegan food with the shortest line?"*\n` +
               `• *"Show me the step-free route to Section 114"*\n` +
               `• *"What is the fastest way to the Metro after the match?"*\n` +
               `• *"Where is the sensory calming room?"*\n` +
               `• *"What just happened in the match?"*`,
      badges: ["Multilingual AI", "Real-Time Telemetry", "FIFA World Cup 2026"],
      action: { label: "Explore Stadium Map", type: "EXPLORE_MAP" }
    };
  }

  /**
   * GenAI Autonomous SOP & Incident Response Generator
   * Produces an ISO 22301 / FIFA Safety Standard incident resolution protocol in real-time.
   */
  generateIncidentSOP(incident, stadium) {
    const timestamp = new Date().toLocaleTimeString();
    
    let sopSteps = [];
    let assignedAgency = [];
    let digitalSignageText = "";
    let broadcastLangs = ["EN", "ES", "FR"];

    if (incident.category === "Crowd Control") {
      sopSteps = [
        "Activate dynamic wayfinding LEDs directing incoming fans to alternate gates (e.g. Gate A / Gate F).",
        "Deploy 6 Multilingual Volunteers to ingress queue to perform line-busting ticket validation.",
        "Adjust turnstile throughput parameters to rapid-flow mode (contactless NFC bypass).",
        "Coordinate with Transit Dispatch to hold next shuttle batch for 4 minutes to stagger arrival."
      ];
      assignedAgency = ["FIFA Venue Security", "Volunteers Sector 1", "Crowd Dynamics Team"];
      digitalSignageText = "ATTENTION FANS: Gate B busy. Please use Gate A or Gate C for 0-minute wait.";
    } else if (incident.category === "Medical") {
      sopSteps = [
        "Dispatch nearest EMT Rapid Response Cart from Medical Suite 133 with automated defibrillator & hydration kit.",
        "Security officer on-site to create a 3-meter sterile access perimeter around patient.",
        "Update venue command dashboard with patient vital status and evacuation pathway readiness.",
        "Liaise with local hospital trauma center standby if secondary transfer is indicated."
      ];
      assignedAgency = ["Meadowlands Paramedic Unit 2", "Zone Host Lead", "Emergency Medical Director"];
      digitalSignageText = "Please clear aisleway 108 for medical personnel.";
    } else {
      sopSteps = [
        "Deploy K9 security and local law enforcement detail for 360-degree perimeter scan.",
        "Check Vision AI camera history for object drop timestamp and owner face trajectory.",
        "If verified benign lost property, route item to Digital Lost & Found AI Locker #4.",
        "Push notification sent to fan ticket app based on seating telemetry proximity."
      ];
      assignedAgency = ["Stadium Law Enforcement Detail", "Lost & Found AI Dispatch", "CCTV AI Monitoring"];
      digitalSignageText = "Stadium operations active. Report unattended items to nearest volunteer.";
    }

    return {
      incidentId: incident.id,
      generatedAt: timestamp,
      priorityLevel: incident.severity === "Critical" ? "ALPHA 1 (CRITICAL PRIORITY)" : incident.severity === "High" ? "BRAVO 2 (HIGH PRIORITY)" : "CHARLIE 3 (STANDARD)",
      targetZone: incident.zone,
      riskScore: incident.cctvAnomalyScore,
      steps: sopSteps,
      agencies: assignedAgency,
      signageOverride: digitalSignageText,
      multilingualBroadcast: {
        en: digitalSignageText,
        es: `ATENCIÓN: Puerta congestionada. Por favor use accesos alternos A o C.`,
        fr: `ATTENTION: Accès encombré. Veuillez emprunter les portes A ou C.`
      },
      estimatedResolutionTime: "6 to 8 minutes"
    };
  }

  /**
   * GenAI "What-If" Crisis Simulation Engine
   */
  runCrisisSimulation(scenarioKey, stadiumId = "metlife") {
    const stadium = STADIUMS_DATA[stadiumId] || STADIUMS_DATA.metlife;

    const SCENARIOS = {
      storm: {
        title: "Sudden Severe Thunderstorm & Lightning at 75th Minute",
        category: "Weather & Evacuation",
        probability: "Simulated Stress Test",
        impactMetrics: {
          egressSurge: "+145% Concourses",
          transitDelay: "+35 mins Metro",
          energyLoad: "+18% HVAC/Pumps",
          safetyRiskIndex: "High (Level 3)"
        },
        aiActionPlan: [
          "Auto-trigger stadium concourse sheltering protocol: Halt open-roof / pitch-level standing areas.",
          "Dynamic signage activates across 840 screens: 'Shelter in Concourse Levels 100/200 - Match on Brief Hold'.",
          "Synchronize NJ Transit / Metro to stage 14 backup trains on express sidings for early egress capacity.",
          "GenAI Fan Companion app broadcasts live weather radar and concession vouchers to encourage distributed concourse dwell."
        ],
        emergencyBroadcast: "Severe weather protocol initiated. All spectators please move inside concourse covered zones calmly. Concession stands remain open.",
        volunteerDirective: "Deploy all 120 concourse volunteers to stairwells to prevent wet-surface slipping and direct fan sheltering."
      },
      metro_failure: {
        title: "Main Metro/Rail Signal Failure during Final Whistle Egress",
        category: "Transportation Grid",
        probability: "Simulated Stress Test",
        impactMetrics: {
          egressSurge: "+210% Plaza Congestion",
          transitDelay: "+55 mins",
          energyLoad: "Normal",
          safetyRiskIndex: "Critical (Level 4)"
        },
        aiActionPlan: [
          "Instant mobilization of 60 auxiliary FIFA clean-diesel & EV shuttle buses to Plaza Egress Loop.",
          "OmniAssist Fan Concierge pushes real-time dynamic rerouting vouchers to all 80,000 app users.",
          "Fan Plaza Fan Fest stage powers up extended post-match DJ concert to retain 35% of crowd inside venue perimeter.",
          "Traffic light sequencing dynamically adjusted by AI to give emergency bus lanes 90% green light priority."
        ],
        emergencyBroadcast: "Transit alert: Rail service temporarily delayed. Free express shuttles operating at East Plaza. Fan Fest celebrations continuing for 45 minutes.",
        volunteerDirective: "Direct fans away from Rail Station turnstiles toward Shuttle Bus Staging Zones A, B, and C."
      },
      gate_outage: {
        title: "Biometric Scanner Network Outage at Gate B (15k Fans Outside)",
        category: "Cyber & Access Control",
        probability: "Simulated Stress Test",
        impactMetrics: {
          egressSurge: "+180% Queue Density",
          transitDelay: "+15 mins Ingress",
          energyLoad: "Normal",
          safetyRiskIndex: "High (Level 3)"
        },
        aiActionPlan: [
          "Failover to decentralized offline NFC token validators on handheld volunteer tablets.",
          "AI Crowd Radar redirects 6,000 fans via stadium exterior LED towers to underutilized Gates A and D (4 min wait).",
          "Open emergency wide-lane bypass turnstiles with dual manual visual credential check.",
          "Dispatch 12 Multilingual Volunteers with megaphone audio prompts in Spanish, English, and French."
        ],
        emergencyBroadcast: "Gate B ticket system experiencing momentary maintenance. Proceed 50 meters right to Gate A for immediate entry.",
        volunteerDirective: "Guide queue tail to Gate A & Gate C; distribute bottled water to fans in line."
      }
    };

    return SCENARIOS[scenarioKey] || SCENARIOS.storm;
  }

  /**
   * Text-to-Speech simulation helper
   */
  speakText(text, lang = "en") {
    if (!this.speechSynthesis) return;
    try {
      this.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      
      const langMap = {
        en: "en-US",
        es: "es-MX",
        fr: "fr-FR",
        pt: "pt-BR",
        de: "de-DE",
        ar: "ar-SA",
        ja: "ja-JP"
      };
      utterance.lang = langMap[lang] || "en-US";
      this.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech synthesis unavailable:", e);
    }
  }

  stopSpeaking() {
    if (this.speechSynthesis) {
      this.speechSynthesis.cancel();
    }
  }
}

// Global instance
const genAI = new GenAIEngine();
