/**
 * NexusArena 2026 - Stadiums & Tournament Dataset
 * FIFA World Cup 2026 Venues, Spatial Layouts, Concessions, Transit & Telemetry
 */

const STADIUMS_DATA = {
  metlife: {
    id: "metlife",
    name: "MetLife Stadium",
    city: "New York / New Jersey, USA",
    role: "FIFA World Cup 2026 Final Venue",
    capacity: 82500,
    currentAttendance: 81420,
    weather: { temp: "23°C", condition: "Clear Sky", wind: "8 km/h NW", humidity: "48%" },
    match: {
      teamA: { code: "ARG", name: "Argentina", flag: "🇦🇷", score: 2 },
      teamB: { code: "FRA", name: "France", flag: "🇫🇷", score: 1 },
      time: "72'",
      half: "2nd Half",
      stage: "FIFA World Cup 2026 Final",
      events: [
        { min: "18'", type: "goal", text: "Goal! Argentina (Messi)" },
        { min: "44'", type: "yellow", text: "Yellow Card - France (Tchouaméni)" },
        { min: "58'", type: "goal", text: "Goal! France (Mbappé)" },
        { min: "69'", type: "goal", text: "Goal! Argentina (Álvarez)" }
      ]
    },
    zones: [
      { id: "north_stand", name: "North Stand (Level 100/200)", capacity: 22000, current: 21800, density: 99, status: "congested", temp: "23.5°C", noise: "98 dB", gate: "Gate A & B" },
      { id: "south_stand", name: "South Stand (Supporters End)", capacity: 22000, current: 21950, density: 100, status: "critical", temp: "24.1°C", noise: "104 dB", gate: "Gate E & F" },
      { id: "east_club", name: "East Concourse & Club Suites", capacity: 19500, current: 18900, density: 97, status: "optimal", temp: "22.0°C", noise: "89 dB", gate: "Gate C & D" },
      { id: "west_vip", name: "West VIP & Media Tribune", capacity: 19000, current: 18770, density: 98, status: "optimal", temp: "21.8°C", noise: "85 dB", gate: "Gate G & H" },
      { id: "plaza_fan", name: "FIFA Fan Plaza & Egress Hub", capacity: 35000, current: 12400, density: 35, status: "optimal", temp: "22.8°C", noise: "82 dB", gate: "Main Transit Plaza" }
    ],
    gates: [
      { id: "gate_a", name: "Gate A (North)", throughput: 142, waitTime: "4 mins", status: "normal", accessibility: true },
      { id: "gate_b", name: "Gate B (North-East)", throughput: 280, waitTime: "16 mins", status: "surge", accessibility: false },
      { id: "gate_c", name: "Gate C (East Transit)", throughput: 190, waitTime: "7 mins", status: "normal", accessibility: true },
      { id: "gate_d", name: "Gate D (East Plaza)", throughput: 165, waitTime: "6 mins", status: "normal", accessibility: true },
      { id: "gate_e", name: "Gate E (South Supporters)", throughput: 310, waitTime: "22 mins", status: "critical", accessibility: false },
      { id: "gate_f", name: "Gate F (South-West)", throughput: 130, waitTime: "3 mins", status: "normal", accessibility: true },
      { id: "gate_g", name: "Gate G (West VIP)", throughput: 85, waitTime: "2 mins", status: "normal", accessibility: true },
      { id: "gate_h", name: "Gate H (West General)", throughput: 175, waitTime: "6 mins", status: "normal", accessibility: true }
    ],
    concessions: [
      { id: "c1", name: "Hudson Valley Gourmet Burgers", category: "Food", dietary: ["Halal Available", "Gluten-Free"], level: "100 Concourse", nearSection: "112", waitTime: 4, rating: 4.8, bestItem: "FIFA Gold Truffle Burger" },
      { id: "c2", name: "Verde Organics & Vegan Bowls", category: "Food", dietary: ["100% Vegan", "Kosher Certified"], level: "100 Concourse", nearSection: "118", waitTime: 2, rating: 4.9, bestItem: "Matchday Quinoa Protein Bowl" },
      { id: "c3", name: "Brooklyn Artisanal Pizza", category: "Food", dietary: ["Vegetarian Options"], level: "200 Concourse", nearSection: "224", waitTime: 12, rating: 4.7, bestItem: "Hot Honey Pepperoni Slice" },
      { id: "c4", name: "Liberty Craft Brewery & Refresh", category: "Beverage", dietary: ["Non-Alcoholic Available"], level: "100 Concourse", nearSection: "104", waitTime: 3, rating: 4.6, bestItem: "World Cup Zero-Proof IPA" },
      { id: "c5", name: "Al-Andalus Halal Street Grill", category: "Food", dietary: ["100% Halal Certified", "Dairy-Free"], level: "200 Concourse", nearSection: "208", waitTime: 5, rating: 4.9, bestItem: "Shawarma Platter" }
    ],
    accessibilityServices: [
      { id: "a1", name: "Sensory Calming Room (Quiet Zone)", location: "Section 119 Upper Mezzanine", status: "Available", capacity: "4/15 occupied", features: "Soundproofing, dim lighting, weighted blankets, sensory toys" },
      { id: "a2", name: "Wheelchair Priority Elevators 1 & 4", location: "Gate C & Gate G", status: "Active", waitTime: "< 1 min", features: "Audio floor announcements, braille buttons, staff attendant" },
      { id: "a3", name: "Live Audio Descriptive Commentary (FIFA ADC)", frequency: "98.5 FM / App Stream", status: "Broadcasting", languages: ["English", "Spanish", "French"] },
      { id: "a4", name: "Medical & Universal Care Center", location: "Section 133 & Section 210", status: "Ready", waitTime: "0 min", features: "Defibrillator, physician, paramedic, sensory first aid" }
    ],
    transit: [
      { id: "t1", mode: "NJ Transit Meadowlands Rail", destination: "Secaucus / Penn Station NYC", status: "High Capacity", interval: "Every 6 mins", crowdLevel: "Moderate", nextTrain: "4 mins" },
      { id: "t2", mode: "FIFA Express Shuttle", destination: "Port Authority NYC & Newark Airport", status: "Continuous", interval: "Every 3 mins", crowdLevel: "Low", nextBus: "2 mins" },
      { id: "t3", mode: "Rideshare Dedicated Zone (Lot E)", destination: "All Tri-State", surgePricing: "1.2x (Managed)", waitTime: "9 mins", status: "Controlled Egress" },
      { id: "t4", mode: "Park & Ride EV Hub", destination: "Meadowlands Lots 1-8", occupancy: "88%", solarPowered: true, freeShuttle: true }
    ],
    sustainability: {
      solarGenerationKw: 3840,
      gridLoadKw: 7200,
      renewablePercentage: 68,
      foodWasteDivertedKg: 1420,
      carbonOffsetTonnes: 18.4,
      publicTransitRatio: "76.8% Fans used Transit"
    }
  },

  azteca: {
    id: "azteca",
    name: "Estadio Azteca",
    city: "Mexico City, Mexico",
    role: "FIFA World Cup 2026 Opening Match Venue",
    capacity: 87523,
    currentAttendance: 86900,
    weather: { temp: "21°C", condition: "Partly Cloudy", wind: "12 km/h E", humidity: "52%" },
    match: {
      teamA: { code: "MEX", name: "Mexico", flag: "🇲🇽", score: 2 },
      teamB: { code: "BRA", name: "Brazil", flag: "🇧🇷", score: 2 },
      time: "81'",
      half: "2nd Half",
      stage: "FIFA 2026 Opening Classic",
      events: [
        { min: "12'", type: "goal", text: "Goal! Mexico (Giménez)" },
        { min: "33'", type: "goal", text: "Goal! Brazil (Vinícius Jr.)" },
        { min: "51'", type: "goal", text: "Goal! Mexico (Lozano)" },
        { min: "74'", type: "goal", text: "Goal! Brazil (Rodrygo)" }
      ]
    },
    zones: [
      { id: "north_stand", name: "Cabecera Norte", capacity: 24000, current: 23900, density: 100, status: "critical", temp: "22.2°C", noise: "106 dB", gate: "Acceso 1 y 2" },
      { id: "south_stand", name: "Cabecera Sur (General)", capacity: 24000, current: 23850, density: 99, status: "congested", temp: "22.5°C", noise: "105 dB", gate: "Acceso 5 y 6" },
      { id: "east_club", name: "Lateral Oriente", capacity: 20000, current: 19650, density: 98, status: "optimal", temp: "21.0°C", noise: "92 dB", gate: "Acceso 3 y 4" },
      { id: "west_vip", name: "Preferente Poniente & Palcos", capacity: 19523, current: 19500, density: 100, status: "optimal", temp: "20.8°C", noise: "88 dB", gate: "Acceso VIP" },
      { id: "plaza_fan", name: "Explanada Tlalpan & Fan Fest", capacity: 40000, current: 18200, density: 45, status: "optimal", temp: "21.5°C", noise: "86 dB", gate: "Metro Huipulco" }
    ],
    gates: [
      { id: "gate_1", name: "Acceso 1 (Calzada de Tlalpan)", throughput: 290, waitTime: "18 mins", status: "surge", accessibility: true },
      { id: "gate_2", name: "Acceso 2 (Norte)", throughput: 160, waitTime: "5 mins", status: "normal", accessibility: false },
      { id: "gate_3", name: "Acceso 3 (Oriente)", throughput: 180, waitTime: "6 mins", status: "normal", accessibility: true },
      { id: "gate_4", name: "Acceso 4 (Sur-Oriente)", throughput: 140, waitTime: "4 mins", status: "normal", accessibility: true },
      { id: "gate_5", name: "Acceso 5 (Sur)", throughput: 320, waitTime: "24 mins", status: "critical", accessibility: false },
      { id: "gate_6", name: "Acceso 6 (Poniente)", throughput: 120, waitTime: "3 mins", status: "normal", accessibility: true }
    ],
    concessions: [
      { id: "az1", name: "Taquería Los Aztecas 1970", category: "Food", dietary: ["Halal Beef Option", "Gluten-Free Corn"], level: "Nivel 100", nearSection: "105", waitTime: 5, rating: 5.0, bestItem: "Tacos al Pastor Especial FIFA" },
      { id: "az2", name: "Cielito Lindo Vegan & Aguas Frescas", category: "Food", dietary: ["100% Plant-Based"], level: "Nivel 200", nearSection: "218", waitTime: 2, rating: 4.8, bestItem: "Guacamole Bar & Jamaica Fizz" },
      { id: "az3", name: "El Molcajete Kosher Grill", category: "Food", dietary: ["Kosher Certified"], level: "Nivel 100", nearSection: "122", waitTime: 4, rating: 4.9, bestItem: "Carne Asada Kosher Skewers" }
    ],
    accessibilityServices: [
      { id: "az_a1", name: "Sala de Calma Sensorial (Zona Tranquila)", location: "Rampa 3 Poniente", status: "Available", capacity: "3/12 ocupado", features: "Aislamiento acústico, terapeutas certificados" },
      { id: "az_a2", name: "Rutas 100% Accesibles para Sillas de Ruedas", location: "Accesos 1, 3 y VIP", status: "Active", waitTime: "< 2 mins", features: "Elevadores panorámicos nuevos, asistencia guiada" }
    ],
    transit: [
      { id: "az_t1", mode: "Tren Ligero CDMX (Estación Estadio Azteca)", destination: "Tasqueña / Metro Línea 2", status: "Express Frequent", interval: "Every 4 mins", crowdLevel: "High", nextTrain: "3 mins" },
      { id: "az_t2", mode: "Metrobús Expreso FIFA Tlalpan", destination: "Insurgentes / Reforma", status: "Fast Transit", interval: "Every 3 mins", crowdLevel: "Moderate", nextBus: "2 mins" }
    ],
    sustainability: {
      solarGenerationKw: 4200,
      gridLoadKw: 6900,
      renewablePercentage: 74,
      foodWasteDivertedKg: 1850,
      carbonOffsetTonnes: 22.1,
      publicTransitRatio: "82.4% Fans used Transit"
    }
  },

  sofi: {
    id: "sofi",
    name: "SoFi Stadium",
    city: "Los Angeles (Inglewood), California, USA",
    role: "FIFA World Cup 2026 Quarterfinal Venue",
    capacity: 70240,
    currentAttendance: 69850,
    weather: { temp: "25°C", condition: "Sunny & Mild", wind: "9 km/h W", humidity: "40%" },
    match: {
      teamA: { code: "USA", name: "United States", flag: "🇺🇸", score: 1 },
      teamB: { code: "GER", name: "Germany", flag: "🇩🇪", score: 0 },
      time: "64'",
      half: "2nd Half",
      stage: "FIFA 2026 Quarterfinal",
      events: [
        { min: "37'", type: "goal", text: "Goal! USA (Pulisic)" },
        { min: "52'", type: "yellow", text: "Yellow Card - Germany (Rüdiger)" }
      ]
    },
    zones: [
      { id: "north_stand", name: "North Oculus End Zone", capacity: 18000, current: 17900, density: 99, status: "congested", temp: "22.0°C", noise: "96 dB", gate: "Entry 1 & 2" },
      { id: "south_stand", name: "South Lake Terrace & Plaza", capacity: 18000, current: 17850, density: 99, status: "optimal", temp: "22.5°C", noise: "94 dB", gate: "Entry 8 & 9" },
      { id: "east_club", name: "East VIP & Premier Club", capacity: 17240, current: 17100, density: 99, status: "optimal", temp: "21.5°C", noise: "88 dB", gate: "Entry 4 & 5" },
      { id: "west_vip", name: "West Champion Level & Suites", capacity: 17000, current: 17000, density: 100, status: "optimal", temp: "21.4°C", noise: "87 dB", gate: "Entry 11 & 12" }
    ],
    gates: [
      { id: "entry_1", name: "Entry 1 (North American Airlines Plaza)", throughput: 210, waitTime: "9 mins", status: "normal", accessibility: true },
      { id: "entry_5", name: "Entry 5 (East Canyon)", throughput: 310, waitTime: "21 mins", status: "critical", accessibility: false },
      { id: "entry_8", name: "Entry 8 (South Lake Entrance)", throughput: 110, waitTime: "3 mins", status: "normal", accessibility: true },
      { id: "entry_11", name: "Entry 11 (West VIP Pavilion)", throughput: 90, waitTime: "2 mins", status: "normal", accessibility: true }
    ],
    concessions: [
      { id: "sf1", name: "Pacific Coast Fish Tacos & Poke", category: "Food", dietary: ["Gluten-Free", "Pescatarian"], level: "Level 100", nearSection: "120", waitTime: 3, rating: 4.9, bestItem: "Wild Mahi-Mahi Tacos" },
      { id: "sf2", name: "Venice Beach Plant Craft", category: "Food", dietary: ["100% Organic Vegan"], level: "Level 200", nearSection: "214", waitTime: 2, rating: 4.8, bestItem: "Crispy Cauliflower Wings" },
      { id: "sf3", name: "Sunset Boulevard Halal Smash", category: "Food", dietary: ["Halal Certified"], level: "Level 100", nearSection: "108", waitTime: 6, rating: 4.9, bestItem: "Double Wagyu Halal Smashburger" }
    ],
    accessibilityServices: [
      { id: "sf_a1", name: "KultureCity Sensory Room", location: "Level 2 Upper Concourse", status: "Available", capacity: "2/10 occupied", features: "Sensory bags, noise-cancelling headphones, certified staff" },
      { id: "sf_a2", name: "Universal Step-Free Transit Ramps", location: "All Entries 1-12", status: "Active", waitTime: "< 1 min", features: "Autonomous electric cart escorts available upon request" }
    ],
    transit: [
      { id: "sf_t1", mode: "LA Metro K-Line (Downtown Inglewood Connector)", destination: "Metro C-Line & LAX Airport", status: "High Frequency", interval: "Every 5 mins", crowdLevel: "Moderate", nextTrain: "2 mins" },
      { id: "sf_t2", mode: "SoFi Autonomous EV Shuttles", destination: "Inglewood Metro Hub & Remote Lots", status: "Active", interval: "Continuous", crowdLevel: "Low", nextBus: "1 min" }
    ],
    sustainability: {
      solarGenerationKw: 5100,
      gridLoadKw: 6400,
      renewablePercentage: 88,
      foodWasteDivertedKg: 2100,
      carbonOffsetTonnes: 26.5,
      publicTransitRatio: "79.2% Fans used Transit"
    }
  },

  bcplace: {
    id: "bcplace",
    name: "BC Place",
    city: "Vancouver, British Columbia, Canada",
    role: "FIFA World Cup 2026 Pacific Hub",
    capacity: 54500,
    currentAttendance: 54100,
    weather: { temp: "19°C", condition: "Breezy & Clean", wind: "14 km/h SW", humidity: "56%" },
    match: {
      teamA: { code: "CAN", name: "Canada", flag: "🇨🇦", score: 1 },
      teamB: { code: "JPN", name: "Japan", flag: "🇯🇵", score: 1 },
      time: "55'",
      half: "2nd Half",
      stage: "FIFA 2026 Round of 16",
      events: [
        { min: "28'", type: "goal", text: "Goal! Canada (David)" },
        { min: "49'", type: "goal", text: "Goal! Japan (Mitoma)" }
      ]
    },
    zones: [
      { id: "north_stand", name: "North Stand (Robson Plaza)", capacity: 14500, current: 14400, density: 99, status: "optimal", temp: "20.1°C", noise: "94 dB", gate: "Gate A & B" },
      { id: "south_stand", name: "South Stand (False Creek)", capacity: 14500, current: 14350, density: 99, status: "optimal", temp: "20.4°C", noise: "95 dB", gate: "Gate E & F" },
      { id: "east_club", name: "East Concourse (Pacific Blvd)", capacity: 13000, current: 12900, density: 99, status: "congested", temp: "20.2°C", noise: "91 dB", gate: "Gate C & D" },
      { id: "west_vip", name: "West VIP Suites & Media", capacity: 12500, current: 12450, density: 100, status: "optimal", temp: "19.8°C", noise: "86 dB", gate: "Gate G & H" }
    ],
    gates: [
      { id: "bc_a", name: "Gate A (Terry Fox Plaza)", throughput: 230, waitTime: "12 mins", status: "surge", accessibility: true },
      { id: "bc_c", name: "Gate C (Pacific Boulevard)", throughput: 140, waitTime: "4 mins", status: "normal", accessibility: true },
      { id: "bc_e", name: "Gate E (False Creek)", throughput: 110, waitTime: "3 mins", status: "normal", accessibility: false },
      { id: "bc_g", name: "Gate G (VIP)", throughput: 70, waitTime: "2 mins", status: "normal", accessibility: true }
    ],
    concessions: [
      { id: "bc1", name: "Wild BC Salmon & Poutine Fusion", category: "Food", dietary: ["Pescatarian", "Gluten-Friendly"], level: "Level 100", nearSection: "109", waitTime: 4, rating: 4.9, bestItem: "Pacific Maple Glazed Salmon Bowl" },
      { id: "bc2", name: "Vancouver Coast Vegan Bakery & Coffee", category: "Food", dietary: ["100% Vegan"], level: "Level 200", nearSection: "216", waitTime: 2, rating: 4.8, bestItem: "Organic Nanaimo Bar & Oat Latte" }
    ],
    accessibilityServices: [
      { id: "bc_a1", name: "Sensory Haven Quiet Suite", location: "Section 222", status: "Available", capacity: "1/8 occupied", features: "Sensory bubble tubes, dim mood lighting, noise cancellation" },
      { id: "bc_a2", name: "Braille Tactile Wayfinding & ADA Ramps", location: "All Levels", status: "Active", waitTime: "0 min", features: "Dedicated accessibility liaisons" }
    ],
    transit: [
      { id: "bc_t1", mode: "TransLink SkyTrain (Stadium-Chinatown Station)", destination: "Expo Line & Millennium Line", status: "Ultra-High Frequency", interval: "Every 2 mins", crowdLevel: "Moderate", nextTrain: "1 min" },
      { id: "bc_t2", mode: "False Creek Ferries & Aquabus", destination: "Granville Island & Yaletown", status: "Scenic Egress", interval: "Every 8 mins", crowdLevel: "Low", nextBus: "5 mins" }
    ],
    sustainability: {
      solarGenerationKw: 2900,
      gridLoadKw: 4800,
      renewablePercentage: 92,
      foodWasteDivertedKg: 1150,
      carbonOffsetTonnes: 14.8,
      publicTransitRatio: "85.6% Fans used Transit"
    }
  }
};

/**
 * Initial Simulated Incidents Stream
 */
const INITIAL_INCIDENTS = [
  {
    id: "inc-101",
    time: "71:20",
    stadium: "metlife",
    title: "Gate B Ingress Bottleneck & Surge",
    category: "Crowd Control",
    severity: "High",
    zone: "Gate B (North-East)",
    cctvAnomalyScore: "88%",
    summary: "Incoming crowd rate spiked +42% due to bus arrival. Queue wait time exceeding 16 minutes. Potential safety bottleneck detected by Vision AI.",
    status: "Active",
    recommendedAction: "Divert flow to Gate A (4 min wait) via LED Dynamic Signage; Dispatch 4 Multilingual Volunteers to split ticket scanning line.",
    assignedStaff: ["Volunteer Unit Alpha (Spanish/English)", "Security Detail 3"]
  },
  {
    id: "inc-102",
    time: "68:45",
    stadium: "metlife",
    title: "Medical Assistance - Heat Fatigue",
    category: "Medical",
    severity: "Medium",
    zone: "Section 108 (Row 14)",
    cctvAnomalyScore: "94%",
    summary: "Fan signaled venue staff for dizziness and dehydration. Paramedic AI dispatch triggered.",
    status: "In Progress",
    recommendedAction: "EMT Unit 2 en route with electrolyte kit & wheelchair escort to Section 133 Medical Suite.",
    assignedStaff: ["EMT Unit 2 (Dr. Vance)", "Zone 108 Host"]
  },
  {
    id: "inc-103",
    time: "65:10",
    stadium: "metlife",
    title: "Unattended Rucksack Near Restroom 112",
    category: "Security",
    severity: "Low",
    zone: "Concourse 100 (Near Sec 112)",
    cctvAnomalyScore: "76%",
    summary: "Object static for >15 minutes. Camera 104 AI flagged lost property vs security concern.",
    status: "Investigating",
    recommendedAction: "Security Officer Delgado inspecting on site; Owner notified via FIFA App Push Notification.",
    assignedStaff: ["Officer Delgado", "Lost & Found AI Hub"]
  },
  {
    id: "inc-104",
    time: "60:05",
    stadium: "azteca",
    title: "Acceso 5 General Crowd Crush Risk",
    category: "Crowd Control",
    severity: "Critical",
    zone: "Cabecera Sur (Acceso 5)",
    cctvAnomalyScore: "96%",
    summary: "Dense surge of 3,200 fans pushing towards turnstiles after disallowed goal VAR check.",
    status: "Active",
    recommendedAction: "Open emergency relief turnstiles 5C & 5D; Trigger Spanish voice broadcast on plaza speakers directing to Acceso 6.",
    assignedStaff: ["Policía CDMX Sector Sur", "Equipo Voluntarios Azteca"]
  }
];

/**
 * Volunteer Roster with Language and Location Skills
 */
const VOLUNTEERS_ROSTER = [
  { id: "vol-1", name: "Sofia Morales", languages: ["Spanish", "English", "Portuguese"], location: "Gate A Plaza", status: "Available", specialty: "Crowd Direction & Accessibility" },
  { id: "vol-2", name: "Liam Chen", languages: ["English", "Mandarin", "French"], location: "Section 114 Concourse", status: "Assigned", specialty: "Medical Liaison & Fan Guide" },
  { id: "vol-3", name: "Amina Al-Mansoor", languages: ["Arabic", "English", "French"], location: "Gate C Transit Hub", status: "Available", specialty: "Multilingual Assistance" },
  { id: "vol-4", name: "Mateo Silva", languages: ["Portuguese", "Spanish", "English"], location: "South Stand Mezzanine", status: "Available", specialty: "De-escalation & Wayfinding" },
  { id: "vol-5", name: "Yuki Tanaka", languages: ["Japanese", "English"], location: "VIP West Lobby", status: "Available", specialty: "VIP & Protocol Assistance" },
  { id: "vol-6", name: "Hans Becker", languages: ["German", "English", "Dutch"], location: "Gate E Supporters", status: "Assigned", specialty: "Emergency Response Support" }
];
