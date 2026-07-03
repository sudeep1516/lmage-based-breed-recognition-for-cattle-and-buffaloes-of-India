// ============================================================================
// 1. BREED DATABASE
// ============================================================================
const breedsData = {
  "Gir": {
    name: "Gir Cow",
    scientific: "Bos indicus",
    category: "Cattle",
    purpose: "Milch (Dairy)",
    origin: "Gujarat",
    nativeTract: "Gir Forest, Junagadh, Bhavnagar, Rajkot, Amreli (Gujarat)",
    color: "Reddish-brown, mottled with white patches or spots",
    description: "One of the most famous Zebu dairy breeds of India. Highly sought after for its exceptional milk yield, resistance to tropical diseases, and extreme docility. Easily recognized by its uniquely curved horns and massive bulging forehead.",
    hump: "Large & Prominent",
    ears: "Long, pendulous, folded like a leaf",
    horns: "Curved downwards and backwards, starting from head-sides",
    milkYield: "2,000 - 2,500 L per lactation",
    avgYieldNum: 15.5, // Liters per day avg
    fatContent: "4.5% - 4.9%",
    avgFatNum: 4.7,
    heatTolerance: 9.5, // out of 10
    draftUtility: 4.0, // out of 10
    weight: "380 - 450 kg",
    avgWeightNum: 420,
    image: "samples/gir_cow.png",
    traits: [
      "Convex dome-like forehead acting as a thermal shield",
      "Long pendulous leaf-like ears hanging straight down",
      "Horns sweeping downwards, backwards, and curling inwards",
      "Prominent humped back containing high reserves of fat tissue"
    ],
    canvasPoints: [
      { x: 0.35, y: 0.32, label: "Dome Forehead" },
      { x: 0.38, y: 0.44, label: "Pendulous Ears" },
      { x: 0.28, y: 0.25, label: "Curved Horns" },
      { x: 0.62, y: 0.28, label: "Prominent Hump" }
    ]
  },
  "Sahiwal": {
    name: "Sahiwal Cow",
    scientific: "Bos indicus",
    category: "Cattle",
    purpose: "Milch (Dairy)",
    origin: "Punjab",
    nativeTract: "Montgomery district (Pakistan), extensively bred in Punjab & Haryana",
    color: "Reddish-dun, pale red, or dark brown",
    description: "Undisputed champion dairy cattle breed of the Indian subcontinent. Features a heavy lethargic build and loose skin folds. Extremely resilient to heat waves and tick-borne parasites, making it popular in tropical farming worldwide.",
    hump: "Medium / Rounded",
    ears: "Medium, horizontal",
    horns: "Short and thick, pointing outwards",
    milkYield: "2,500 - 3,200 L per lactation",
    avgYieldNum: 18.0,
    fatContent: "4.8% - 5.1%",
    avgFatNum: 4.9,
    heatTolerance: 9.8,
    draftUtility: 3.5,
    weight: "400 - 500 kg",
    avgWeightNum: 450,
    image: "samples/sahiwal_cow.png",
    traits: [
      "Rich reddish-dun coat color with skin wrinkles",
      "Heavy, loose skin below the neck (large dewlap)",
      "Short stumpy horns sweeping outwards",
      "Robust udders with symmetric teats for high yield"
    ],
    canvasPoints: [
      { x: 0.32, y: 0.30, label: "Broad Forehead" },
      { x: 0.34, y: 0.45, label: "Stumpy Horns" },
      { x: 0.38, y: 0.55, label: "Heavy Loose Dewlap" },
      { x: 0.58, y: 0.35, label: "Medium Hump" }
    ]
  },
  "Kankrej": {
    name: "Kankrej Bull",
    scientific: "Bos indicus",
    category: "Cattle",
    purpose: "Dual Purpose (Milk & Draft)",
    origin: "Gujarat",
    nativeTract: "Kutch, Banaskantha, Mehsana, Ahmedabad (Gujarat)",
    color: "Silver-grey, iron-grey, or steel-black",
    description: "A majestic, heavily built breed, historically used for both milk production and heavy agricultural transport. Famous for its majestic gait called the 'Sawai Chal' (a quick, rhythmic 1.25x stride) and massive lyre-shaped horns.",
    hump: "Very Large & Erect",
    ears: "Long, open and pointing forward",
    horns: "Massive, lyre-shaped, pointing vertically and curved outward",
    milkYield: "1,500 - 1,800 L per lactation",
    avgYieldNum: 10.5,
    fatContent: "4.6% - 4.8%",
    avgFatNum: 4.7,
    heatTolerance: 9.0,
    draftUtility: 9.0,
    weight: "550 - 700 kg",
    avgWeightNum: 620,
    image: "samples/kankrej_bull.png",
    traits: [
      "Stunning massive lyre-shaped horns pointing upwards",
      "Unique 'Sawai Chal' walking gait with proud head carriage",
      "Huge hump located perfectly above the shoulders",
      "Silver-grey body coat shaded darker on neck and shoulders"
    ],
    canvasPoints: [
      { x: 0.32, y: 0.26, label: "Dished Forehead" },
      { x: 0.28, y: 0.12, label: "Lyre-shaped Horns" },
      { x: 0.54, y: 0.20, label: "Massive Hump" },
      { x: 0.45, y: 0.40, label: "Steel-Grey Shading" }
    ]
  },
  "Ongole": {
    name: "Ongole Cattle",
    scientific: "Bos indicus",
    category: "Cattle",
    purpose: "Dual Purpose / Draft",
    origin: "Andhra Pradesh",
    nativeTract: "Prakasam, Guntur, Nellore, Bapatla districts (Andhra Pradesh)",
    color: "Glossy white or light grey with black points",
    description: "An internationally famous draft breed. Ongole bulls are legendary for their strength, muscular structure, and calm temperament. The breed was exported to Brazil, where it formed the base for the massive Nelore cattle industry.",
    hump: "Large & Muscular",
    ears: "Medium, alert",
    horns: "Short and blunt, pointing outwards",
    milkYield: "1,200 - 1,500 L per lactation",
    avgYieldNum: 8.0,
    fatContent: "4.2% - 4.5%",
    avgFatNum: 4.3,
    heatTolerance: 9.6,
    draftUtility: 9.5,
    weight: "500 - 650 kg",
    avgWeightNum: 580,
    image: "samples/gir_cow.png", // Fallback to sample
    traits: [
      "Pure glossy white color with dark patches around eyes",
      "Extremely muscular hump and chest, suited for heavy pulling",
      "Alert, short ears and stubby blunt horns",
      "Tough, black skin that repels biting flies and sun rays"
    ],
    canvasPoints: [
      { x: 0.30, y: 0.28, label: "Short Blunt Horns" },
      { x: 0.56, y: 0.22, label: "Muscular Hump" },
      { x: 0.32, y: 0.44, label: "Sleek Dewlap" },
      { x: 0.65, y: 0.45, label: "Glossy White Coat" }
    ]
  },
  "Hallikar": {
    name: "Hallikar Cattle",
    scientific: "Bos indicus",
    category: "Cattle",
    purpose: "Draft Breed",
    origin: "Karnataka",
    nativeTract: "Tumkur, Hassan, Mandya, Mysore, Kolar (Karnataka)",
    color: "Dark grey to black with light grey markings",
    description: "The epitome of speed and endurance. Hallikar cattle are a premier draft breed native to Karnataka. Historically, they were kept by royal families and utilized for rapid troop transports and express agricultural carts.",
    hump: "Compact & Firm",
    ears: "Small, narrow, horizontal",
    horns: "Long, vertical, pointing backward close together, ending in sharp tips",
    milkYield: "500 - 800 L per lactation",
    avgYieldNum: 4.0,
    fatContent: "4.0% - 4.2%",
    avgFatNum: 4.1,
    heatTolerance: 9.2,
    draftUtility: 9.8,
    weight: "400 - 520 kg",
    avgWeightNum: 460,
    image: "samples/kankrej_bull.png", // Fallback
    traits: [
      "Long vertical horns pointing backwards close to each other",
      "Sleek, aerodynamic head structure built for speed",
      "Compact humped frame with highly efficient muscle fibers",
      "Remarkable running endurance in dry tropical climates"
    ],
    canvasPoints: [
      { x: 0.34, y: 0.28, label: "Long Vertical Horns" },
      { x: 0.32, y: 0.36, label: "Sleek Head Profile" },
      { x: 0.55, y: 0.32, label: "Compact Hump" },
      { x: 0.62, y: 0.48, label: "Athletic Frame" }
    ]
  },
  "Murrah": {
    name: "Murrah Buffalo",
    scientific: "Bubalus bubalis",
    category: "Buffalo",
    purpose: "Milch (Dairy)",
    origin: "Haryana",
    nativeTract: "Rohtak, Jind, Hisar, Sonipat (Haryana), Punjab",
    color: "Jet-black with glossy finish",
    description: "The absolute crown jewel of dairy buffaloes, commonly referred to as the 'Black Gold' of India. Murrah buffaloes produce the highest daily milk output among buffalo breeds, with milk exceptionally rich in fat, perfect for ghee.",
    hump: "Flat (No Hump)",
    ears: "Short, thin and active",
    horns: "Short, tightly curled in a spiral structure",
    milkYield: "2,200 - 3,500 L per lactation",
    avgYieldNum: 20.0,
    fatContent: "7.0% - 8.2%",
    avgFatNum: 7.6,
    heatTolerance: 8.2,
    draftUtility: 3.0,
    weight: "550 - 680 kg",
    avgWeightNum: 600,
    image: "samples/murrah_buffalo.png",
    traits: [
      "Tightly coiled, spiral horns (the main Murrah marker)",
      "Jet-black, shiny hair and skin coat",
      "Massive body weight with a wedge-shaped frame",
      "Extremely quiet, docile disposition"
    ],
    canvasPoints: [
      { x: 0.28, y: 0.28, label: "Tightly Curled Horns" },
      { x: 0.34, y: 0.36, label: "Flat Buffalo Head" },
      { x: 0.52, y: 0.42, label: "No Hump (Flat)" },
      { x: 0.62, y: 0.55, label: "Glossy Jet-Black Skin" }
    ]
  },
  "Jaffarabadi": {
    name: "Jaffarabadi Buffalo",
    scientific: "Bubalus bubalis",
    category: "Buffalo",
    purpose: "Milch (Dairy)",
    origin: "Gujarat",
    nativeTract: "Gir forests, Junagadh, Jamnagar (Gujarat)",
    color: "Deep black",
    description: "The largest and heaviest breed of buffalo in India. Famous for its massive head, prominent bulging forehead, and huge, heavy horns that droop downwards along the neck and then curve slightly upwards.",
    hump: "Flat (No Hump)",
    ears: "Large, drooping, below horns",
    horns: "Exceptionally heavy, thick at base, drooping downwards",
    milkYield: "1,800 - 2,200 L per lactation",
    avgYieldNum: 14.5,
    fatContent: "7.2% - 8.5%",
    avgFatNum: 7.8,
    heatTolerance: 8.0,
    draftUtility: 4.5,
    weight: "650 - 800 kg",
    avgWeightNum: 720,
    image: "samples/murrah_buffalo.png", // Fallback
    traits: [
      "Exceptionally heavy, massive drooping horns",
      "Very prominent bulging forehead",
      "Massive body structure (largest buffalo of India)",
      "Highly rich milk fat percentage"
    ],
    canvasPoints: [
      { x: 0.30, y: 0.35, label: "Bulging Forehead" },
      { x: 0.25, y: 0.44, label: "Massive Drooping Horns" },
      { x: 0.58, y: 0.42, label: "Heavy Wedge Body" },
      { x: 0.42, y: 0.58, label: "Deep Black Coat" }
    ]
  },
  "Surti": {
    name: "Surti Buffalo",
    scientific: "Bubalus bubalis",
    category: "Buffalo",
    purpose: "Milch (Dairy)",
    origin: "Gujarat",
    nativeTract: "Vadodara, Bharuch, Kheda, Surat (Gujarat)",
    color: "Rusty brown to silver-grey",
    description: "A highly economical, medium-sized dairy buffalo breed. Surti buffaloes are easily identified by their unique sickle-shaped horns and two distinct white collars: one around the jawline and another around the brisket.",
    hump: "Flat (No Hump)",
    ears: "Medium, horizontal",
    horns: "Medium length, sickle-shaped, flat, pointing back & up",
    milkYield: "1,500 - 1,800 L per lactation",
    avgYieldNum: 11.5,
    fatContent: "7.0% - 7.5%",
    avgFatNum: 7.3,
    heatTolerance: 8.5,
    draftUtility: 3.5,
    weight: "380 - 450 kg",
    avgWeightNum: 410,
    image: "samples/murrah_buffalo.png", // Fallback
    traits: [
      "Sleek sickle-shaped horns pointing backwards",
      "Two white stripes/collars (chin & chest collars)",
      "Medium compact build, highly economical feed conversion",
      "Rusty-brownish skin color"
    ],
    canvasPoints: [
      { x: 0.28, y: 0.32, label: "Sickle-shaped Horns" },
      { x: 0.34, y: 0.48, label: "White Jaw Collar" },
      { x: 0.38, y: 0.58, label: "White Chest Collar" },
      { x: 0.58, y: 0.48, label: "Rusty-Brown Skin" }
    ]
  }
};

// State context mappings for the Interactive Map
const statesData = {
  "Gujarat": {
    region: "Western Agro-Climatic Zone",
    desc: "Gujarat is the absolute hotbed of bovine genetic wealth in India. Characterized by dry, hot summers, this region produced heavy, resilient Zebu cattle breeds and dairy buffaloes with exceptional heat tolerance.",
    breeds: ["Gir", "Kankrej", "Surti", "Jaffarabadi"]
  },
  "Punjab": {
    region: "Northern Irrigation Plains",
    desc: "With abundant water and fodder, Punjab is home to some of the highest-yielding dairy livestock of the subcontinent. Famous for high dairy genetics.",
    breeds: ["Sahiwal", "Murrah"]
  },
  "Haryana": {
    region: "Sutlej-Ganga Semi-Arid Belt",
    desc: "Haryana is internationally famous as the native breeding ground of the elite Murrah buffalo (the 'Black Gold of India') and Sahiwal dairy cattle. The state is pioneer in livestock genetics.",
    breeds: ["Murrah", "Sahiwal"]
  },
  "Karnataka": {
    region: "Deccan Plateau & Hilly Zone",
    desc: "Karnataka's rugged terrains and dry agriculture necessitated the breeding of highly agile, fast, and sturdy draft cattle. Home of the elite Hallikar breed.",
    breeds: ["Hallikar"]
  },
  "Andhra Pradesh": {
    region: "Eastern Coastal & Delta Belt",
    desc: "Warm and humid coastal plains, native tract of the legendary Ongole breed. Built white-coated cattle that are extremely robust and tick-resistant.",
    breeds: ["Ongole"]
  },
  "Tamil Nadu": {
    region: "Southern Agro-Ecological plains",
    desc: "Known for drought-tolerant draft cattle breeds used heavily in traditional sports and cultivation.",
    breeds: ["Hallikar"] // Mapping our available breeds
  },
  "Rajasthan": {
    region: "Thar Desert Zone",
    desc: "Arid soils requiring resilient dual-purpose breeds. Breeds from neighboring Gujarat (Kankrej, Gir) are heavily populated here.",
    breeds: ["Kankrej", "Gir"]
  },
  "Maharashtra": {
    region: "Central Peninsular Zone",
    desc: "Characterized by hot dry summers, home to hardy local draft cattle and dual-purpose breeds like Gir and Surti in bordering regions.",
    breeds: ["Gir", "Surti"]
  },
  "Uttar Pradesh": {
    region: "Upper & Middle Gangetic Plains",
    desc: "Vast fertile state with high population of Sahiwal cattle and Murrah buffaloes.",
    breeds: ["Sahiwal", "Murrah"]
  }
};

// ============================================================================
// 2. STATE VARIABLES
// ============================================================================
let activeView = "dashboard-view";
let selectedScanImageSrc = null;
let selectedScanBreedName = null; // Used to identify which mock data to load
let scanInterval = null;
let scanCanvas = document.getElementById("scanner-canvas");
let scanCanvasCtx = scanCanvas.getContext("2d");
let scanImageElement = document.getElementById("scan-preview-img");
let activeConsoleTab = "console";
let activeModalBreed = null;
let activeModalTab = "overview";
let activeMapState = null;

// ============================================================================
// 3. INITIALIZATION & ROUTING
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Navigation Event Listeners
  const navItems = document.querySelectorAll(".nav-item, .nav-btn");
  navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      // Find targets (nav-btn might have click event on wrapper, handle it)
      const target = item.getAttribute("data-target");
      if (target) {
        switchView(target);
      }
    });
  });
  
  // Theme Toggle Listener
  const themeToggle = document.querySelector(".theme-toggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const icon = themeToggle.querySelector("i");
    if (document.body.classList.contains("light-theme")) {
      icon.className = "fa-solid fa-sun";
    } else {
      icon.className = "fa-solid fa-moon";
    }
  });

  // Digital Clock Updater
  setInterval(updateClock, 1000);
  updateClock();
  
  // Populate Explorer Breed Grid
  renderExplorerGrid();
  
  // Initialize Comparison Dropdowns
  initComparisonDropdowns();
  
  // Map SVGs Event Listeners
  initMapEvents();
  
  // Scanner Setup
  initScannerEvents();
  
  // Modal Closing Setup
  document.getElementById("close-modal-btn").addEventListener("click", closeModal);
  document.getElementById("breed-detail-modal").addEventListener("click", (e) => {
    if (e.target.id === "breed-detail-modal") closeModal();
  });
  
  // Search bar binder
  document.getElementById("global-search").addEventListener("input", (e) => {
    const query = e.target.value;
    // Redirect to explorer view and set search query
    switchView("explorer-view");
    document.getElementById("explorer-search").value = query;
    filterExplorerBreeds();
  });
});

function switchView(viewId) {
  // Hides active view
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
  
  // Show new view
  const targetView = document.getElementById(viewId);
  if (targetView) targetView.classList.add("active");
  
  // Set active in sidebar
  const navItem = document.querySelector(`.nav-item[data-target="${viewId}"]`);
  if (navItem) navItem.classList.add("active");
  
  activeView = viewId;
  
  // If moving into map view and no state is selected, reset placeholder
  if (viewId === "map-view" && !activeMapState) {
    resetMapSelection();
  }
}

function updateClock() {
  const clockEl = document.getElementById("current-time");
  const now = new Date();
  
  // Format as IST / Indian Time
  const options = {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  };
  const formatter = new Intl.DateTimeFormat('en-IN', options);
  clockEl.textContent = formatter.format(now);
}

// ============================================================================
// 4. SCANNER ENGINE (CANVAS ANIMATIONS & SIMULATION)
// ============================================================================
function initScannerEvents() {
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("image-upload-btn");
  const startScanBtn = document.getElementById("start-scan-btn");
  const resetScanBtn = document.getElementById("reset-scan-btn");
  
  // Drag and drop event handlers
  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.style.borderColor = "var(--accent-amber)";
    dropzone.style.backgroundColor = "rgba(245, 158, 11, 0.03)";
  });
  
  dropzone.addEventListener("dragleave", () => {
    dropzone.style.borderColor = "var(--border-card)";
    dropzone.style.backgroundColor = "transparent";
  });
  
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.style.borderColor = "var(--border-card)";
    dropzone.style.backgroundColor = "transparent";
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUploadedFile(e.dataTransfer.files[0]);
    }
  });
  
  fileInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) {
      handleUploadedFile(e.target.files[0]);
    }
  });
  
  startScanBtn.addEventListener("click", () => {
    runBreedDiagnostics();
  });
  
  resetScanBtn.addEventListener("click", () => {
    resetScanner();
  });
}

// File loading
function handleUploadedFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    selectedScanImageSrc = e.target.result;
    // Guess breed from name if mock demo file, otherwise set as custom
    selectedScanBreedName = "custom";
    loadScannerPreview();
  };
  reader.readAsDataURL(file);
}

// Triggered from Featured Breed / Demo links
function launchDemo(breedKey) {
  let breedName = "Gir";
  if (breedKey === "gir_cow") breedName = "Gir";
  else if (breedKey === "sahiwal_cow") breedName = "Sahiwal";
  else if (breedKey === "murrah_buffalo") breedName = "Murrah";
  else if (breedKey === "kankrej_bull") breedName = "Kankrej";
  
  const path = `samples/${breedKey}.png`;
  switchView("scanner-view");
  loadScannerImage(path, breedName);
}

function loadScannerImage(src, breedName) {
  selectedScanImageSrc = src;
  selectedScanBreedName = breedName;
  loadScannerPreview();
}

function loadScannerPreview() {
  resetScanner(false); // Clean up state but keep image
  
  scanImageElement.src = selectedScanImageSrc;
  document.getElementById("dropzone").classList.add("hidden");
  document.getElementById("preview-container").classList.remove("hidden");
  
  document.getElementById("start-scan-btn").removeAttribute("disabled");
  document.getElementById("scanner-state-lbl").textContent = "Ready to Scan";
  document.getElementById("scanner-state-lbl").className = "scan-status-badge text-amber";
  
  // Set console logs
  const logsContainer = document.getElementById("console-logs");
  logsContainer.innerHTML = `
    <div class="log-line text-info">&gt; [INFO] Image file imported successfully.</div>
    <div class="log-line text-muted">&gt; [INFO] Image dimensions parsed. Ready for neural analysis.</div>
    <div class="log-line text-warn">&gt; [ACTION] Select 'Start Diagnostic Analysis' to begin contour checks.</div>
  `;
  
  // Reset assist radio inputs
  document.querySelectorAll('.radio-card input').forEach(input => input.checked = false);
  
  // Set tab active
  switchConsoleTab("console");
}

function switchConsoleTab(tab) {
  document.querySelectorAll(".console-tab-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".console-tab-content").forEach(content => content.classList.remove("active"));
  
  if (tab === "console") {
    document.getElementById("tab-btn-console").classList.add("active");
    document.getElementById("console-tab").classList.add("active");
  } else {
    document.getElementById("tab-btn-assist").classList.add("active");
    document.getElementById("assist-tab").classList.add("active");
  }
  activeConsoleTab = tab;
}

// Simulated scan logic
function runBreedDiagnostics() {
  const startBtn = document.getElementById("start-scan-btn");
  startBtn.setAttribute("disabled", "true");
  
  document.getElementById("scanner-state-lbl").textContent = "Analyzing...";
  document.getElementById("scanner-state-lbl").className = "scan-status-badge text-blue";
  
  // Show scanner beam sweeping
  document.getElementById("scanner-beam-line").classList.remove("hidden");
  
  const logsContainer = document.getElementById("console-logs");
  logsContainer.innerHTML = `<div class="log-line text-info">&gt; [PROCESS] Executing MobileNetV3-Cattle feed-forward network...</div>`;
  
  // Initialize canvas
  adjustCanvasSize();
  
  // Scanning stages logs
  const stages = [
    { time: 600, log: "&gt; [STAGE 1] Loading pixel buffer. Performing RGB balance normalization...", code: () => drawScanOverlayGrid(0.3) },
    { time: 1300, log: "&gt; [STAGE 2] Running edge-detection kernels. Filtering background noise...", code: () => drawScanOverlayGrid(0.6) },
    { time: 2000, log: "&gt; [STAGE 3] Bounding box locked on bovine subject. Analyzing skeletal landmarks...", code: () => drawBovineBoundingBox() },
    { time: 2700, log: "&gt; [STAGE 4] Measuring anatomical humping ratio, horn angle, and ear drop profile...", code: () => scanFeatureNodes(0.5) },
    { time: 3400, log: "&gt; [STAGE 5] Checking visual parameters against 8 native breed indexes...", code: () => scanFeatureNodes(1) },
    { time: 4000, log: "&gt; [STAGE 6] Extracting class logits. Sorting breed confidence hierarchy...", code: () => drawFinalOverlayResult() }
  ];
  
  stages.forEach(stage => {
    setTimeout(() => {
      const div = document.createElement("div");
      div.className = "log-line";
      div.innerHTML = stage.log;
      logsContainer.appendChild(div);
      logsContainer.scrollTop = logsContainer.scrollHeight;
      
      stage.code();
    }, stage.time);
  });
  
  // Final Completion
  setTimeout(() => {
    document.getElementById("scanner-beam-line").classList.add("hidden");
    document.getElementById("scanner-state-lbl").textContent = "Analysis Complete";
    document.getElementById("scanner-state-lbl").className = "scan-status-badge text-emerald";
    
    showScannerResults();
  }, 4500);
}

// Canvas Drawings
function adjustCanvasSize() {
  scanCanvas.width = scanImageElement.clientWidth;
  scanCanvas.height = scanImageElement.clientHeight;
}

function drawScanOverlayGrid(opacity) {
  adjustCanvasSize();
  const w = scanCanvas.width;
  const h = scanCanvas.height;
  
  scanCanvasCtx.clearRect(0, 0, w, h);
  scanCanvasCtx.strokeStyle = `rgba(59, 130, 246, ${opacity * 0.4})`;
  scanCanvasCtx.lineWidth = 1;
  
  // Draw grid lines
  const size = 30;
  for (let x = 0; x < w; x += size) {
    scanCanvasCtx.beginPath();
    scanCanvasCtx.moveTo(x, 0);
    scanCanvasCtx.lineTo(x, h);
    scanCanvasCtx.stroke();
  }
  for (let y = 0; y < h; y += size) {
    scanCanvasCtx.beginPath();
    scanCanvasCtx.moveTo(0, y);
    scanCanvasCtx.lineTo(w, y);
    scanCanvasCtx.stroke();
  }
}

function drawBovineBoundingBox() {
  const w = scanCanvas.width;
  const h = scanCanvas.height;
  
  // Set padding for box
  const bx = w * 0.15;
  const by = h * 0.15;
  const bw = w * 0.7;
  const bh = h * 0.65;
  
  scanCanvasCtx.strokeStyle = "rgba(245, 158, 11, 0.8)";
  scanCanvasCtx.lineWidth = 2;
  scanCanvasCtx.strokeRect(bx, by, bw, bh);
  
  // Bounding box corners
  scanCanvasCtx.fillStyle = "var(--accent-amber)";
  const cs = 8;
  scanCanvasCtx.fillRect(bx - cs/2, by - cs/2, cs, cs);
  scanCanvasCtx.fillRect(bx + bw - cs/2, by - cs/2, cs, cs);
  scanCanvasCtx.fillRect(bx - cs/2, by + bh - cs/2, cs, cs);
  scanCanvasCtx.fillRect(bx + bw - cs/2, by + bh - cs/2, cs, cs);
  
  // Label
  scanCanvasCtx.font = "bold 11px Inter, sans-serif";
  scanCanvasCtx.fillStyle = "var(--accent-amber)";
  scanCanvasCtx.fillRect(bx, by - 18, 120, 18);
  
  scanCanvasCtx.fillStyle = "white";
  scanCanvasCtx.fillText("BOVINE_SUBJECT_01", bx + 6, by - 5);
}

function scanFeatureNodes(progress) {
  // If custom uploaded image, generate some placeholder points.
  // If demo image, get the points defined in the database.
  let points = [];
  if (selectedScanBreedName === "custom") {
    // Generate simulated points based on inputs or default center-aligned ones
    const humpVal = document.querySelector('input[name="assist-hump"]:checked')?.value || "small";
    const hornVal = document.querySelector('input[name="assist-horns"]:checked')?.value || "normal";
    
    points = [
      { x: 0.35, y: 0.30, label: "Head Region" },
      { x: 0.30, y: 0.20, label: hornVal === "tight-curl" ? "Spiral Horns" : "Horns detected" },
      { x: 0.58, y: 0.28, label: humpVal === "large" ? "Large Hump" : "Body profile" },
      { x: 0.40, y: 0.45, label: "Facial features" }
    ];
  } else {
    const breed = breedsData[selectedScanBreedName];
    if (breed && breed.canvasPoints) {
      points = breed.canvasPoints;
    }
  }
  
  const w = scanCanvas.width;
  const h = scanCanvas.height;
  
  // Redraw bounding box
  drawBovineBoundingBox();
  
  // Calculate count to show
  const countToShow = Math.ceil(points.length * progress);
  
  scanCanvasCtx.fillStyle = "#3b82f6";
  scanCanvasCtx.strokeStyle = "rgba(59, 130, 246, 0.4)";
  
  for (let i = 0; i < countToShow; i++) {
    const pt = points[i];
    const px = pt.x * w;
    const py = pt.y * h;
    
    // Draw pulsing outer ring
    scanCanvasCtx.beginPath();
    scanCanvasCtx.arc(px, py, 10, 0, 2 * Math.PI);
    scanCanvasCtx.stroke();
    
    // Draw center dot
    scanCanvasCtx.beginPath();
    scanCanvasCtx.arc(px, py, 4, 0, 2 * Math.PI);
    scanCanvasCtx.fill();
    
    // Draw text label
    scanCanvasCtx.font = "9px monospace";
    scanCanvasCtx.fillStyle = "#3b82f6";
    scanCanvasCtx.fillRect(px + 10, py - 6, scanCanvasCtx.measureText(pt.label).width + 8, 14);
    
    scanCanvasCtx.fillStyle = "white";
    scanCanvasCtx.fillText(pt.label, px + 14, py + 4);
    
    // Connect lines sequentially
    if (i > 0) {
      const prevPt = points[i - 1];
      scanCanvasCtx.beginPath();
      scanCanvasCtx.moveTo(prevPt.x * w, prevPt.y * h);
      scanCanvasCtx.lineTo(px, py);
      scanCanvasCtx.strokeStyle = "rgba(59, 130, 246, 0.25)";
      scanCanvasCtx.stroke();
    }
  }
}

function drawFinalOverlayResult() {
  const w = scanCanvas.width;
  const h = scanCanvas.height;
  
  // Redraw features
  scanFeatureNodes(1);
  
  // Draw green success ring in the center
  scanCanvasCtx.fillStyle = "rgba(16, 185, 129, 0.1)";
  scanCanvasCtx.strokeStyle = "rgba(16, 185, 129, 0.8)";
  scanCanvasCtx.lineWidth = 3;
  
  scanCanvasCtx.beginPath();
  scanCanvasCtx.arc(w/2, h/2, 40, 0, 2 * Math.PI);
  scanCanvasCtx.fill();
  scanCanvasCtx.stroke();
  
  // Checked icon
  scanCanvasCtx.fillStyle = "var(--accent-emerald)";
  scanCanvasCtx.font = "30px 'Font Awesome 6 Free'";
  scanCanvasCtx.textAlign = "center";
  scanCanvasCtx.textBaseline = "middle";
  scanCanvasCtx.fillText("\uf058", w/2, h/2); // Check circle code
}

// Match logic
function showScannerResults() {
  let detectedBreedKey = "Gir";
  let confidence = 94.7;
  
  // Visual markers logic for custom images
  if (selectedScanBreedName === "custom") {
    // Collect dropdown traits to match breed
    const hump = document.querySelector('input[name="assist-hump"]:checked')?.value || "small";
    const horns = document.querySelector('input[name="assist-horns"]:checked')?.value || "normal";
    const ears = document.querySelector('input[name="assist-ears"]:checked')?.value || "normal";
    
    // Heuristic match logic
    if (hump === "none") {
      // Must be a buffalo
      if (horns === "tight-curl") {
        detectedBreedKey = "Murrah";
        confidence = 96.4;
      } else if (horns === "sickle") {
        detectedBreedKey = "Surti";
        confidence = 93.1;
      } else {
        detectedBreedKey = "Jaffarabadi";
        confidence = 91.5;
      }
    } else {
      // Must be cattle
      if (hump === "large" && horns === "lyre") {
        detectedBreedKey = "Kankrej";
        confidence = 95.8;
      } else if (ears === "pendulous" || horns === "curved-back") {
        detectedBreedKey = "Gir";
        confidence = 94.2;
      } else if (horns === "curved-back") {
        detectedBreedKey = "Gir";
        confidence = 92.5;
      } else if (hump === "small") {
        detectedBreedKey = "Sahiwal";
        confidence = 91.8;
      } else {
        // Fallback to Ongole or Hallikar
        detectedBreedKey = "Ongole";
        confidence = 88.6;
      }
    }
  } else {
    // Demo image matches perfectly
    detectedBreedKey = selectedScanBreedName;
    confidence = 94.7 + Math.random() * 3.5;
  }
  
  const breed = breedsData[detectedBreedKey];
  activeModalBreed = detectedBreedKey; // Set context so detail modal opens this
  
  // Set elements
  document.getElementById("result-breed-name").textContent = breed.name + " Detected";
  document.getElementById("result-scientific-name").textContent = breed.scientific;
  document.getElementById("result-confidence-val").textContent = confidence.toFixed(1) + "%";
  document.getElementById("result-origin").textContent = breed.origin;
  document.getElementById("result-purpose").textContent = breed.purpose;
  document.getElementById("result-yield").textContent = breed.milkYield;
  document.getElementById("result-fat").textContent = breed.fatContent;
  
  // Trait match bars
  const domeVal = breed.category === "Cattle" ? (breed.name === "Gir Cow" ? 98 : 78) : 10;
  const earsVal = breed.category === "Cattle" ? (breed.name === "Gir Cow" ? 94 : 64) : 8;
  const hornsVal = breed.name === "Gir Cow" ? 90 : (breed.name === "Murrah Buffalo" ? 97 : (breed.name === "Kankrej Bull" ? 96 : 80));
  
  document.getElementById("trait-dome-val").textContent = domeVal + "% match";
  document.getElementById("trait-dome-bar").style.width = domeVal + "%";
  
  document.getElementById("trait-ears-val").textContent = earsVal + "% match";
  document.getElementById("trait-ears-bar").style.width = earsVal + "%";
  
  document.getElementById("trait-horns-val").textContent = hornsVal + "% match";
  document.getElementById("trait-horns-bar").style.width = hornsVal + "%";
  
  // Set Candidates table
  document.getElementById("cand-name-0").textContent = breed.name;
  document.getElementById("cand-bar-0").style.width = confidence.toFixed(1) + "%";
  document.getElementById("cand-pct-0").textContent = confidence.toFixed(1) + "%";
  
  // Find a secondary sub-candidate
  let subKeys = Object.keys(breedsData).filter(k => k !== detectedBreedKey && breedsData[k].category === breed.category);
  let subName1 = subKeys[0];
  let subName2 = subKeys[1];
  let subPct1 = (100 - confidence) * 0.6;
  let subPct2 = (100 - confidence) * 0.4;
  
  document.getElementById("cand-name-1").textContent = breedsData[subName1].name;
  document.getElementById("cand-bar-1").style.width = subPct1.toFixed(1) + "%";
  document.getElementById("cand-pct-1").textContent = subPct1.toFixed(1) + "%";
  
  document.getElementById("cand-name-2").textContent = breedsData[subName2].name;
  document.getElementById("cand-bar-2").style.width = subPct2.toFixed(1) + "%";
  document.getElementById("cand-pct-2").textContent = subPct2.toFixed(1) + "%";
  
  // Show Results wrapper
  document.getElementById("scan-result-container").classList.remove("hidden");
  
  // Print console logs completion
  const logsContainer = document.getElementById("console-logs");
  const div = document.createElement("div");
  div.className = "log-line text-info";
  div.innerHTML = `&gt; [SUCCESS] Match established: ${breed.name} (${confidence.toFixed(1)}%). Profile mapped.`;
  logsContainer.appendChild(div);
  logsContainer.scrollTop = logsContainer.scrollHeight;
  
  // Setup button details
  document.getElementById("view-profile-btn").onclick = () => {
    viewBreedDetails(detectedBreedKey);
  };
  
  // Scroll to results
  document.getElementById("scan-result-container").scrollIntoView({ behavior: 'smooth' });
}

function resetScanner(clearImage = true) {
  if (clearImage) {
    selectedScanImageSrc = null;
    selectedScanBreedName = null;
    document.getElementById("dropzone").classList.remove("hidden");
    document.getElementById("preview-container").classList.add("hidden");
    scanImageElement.src = "";
    document.getElementById("start-scan-btn").setAttribute("disabled", "true");
    document.getElementById("scanner-state-lbl").textContent = "Awaiting Image";
    document.getElementById("scanner-state-lbl").className = "scan-status-badge text-muted";
    
    // Clear Canvas
    scanCanvasCtx.clearRect(0, 0, scanCanvas.width, scanCanvas.height);
  }
  
  // Hide results
  document.getElementById("scan-result-container").classList.add("hidden");
  
  // Reset logs
  document.getElementById("console-logs").innerHTML = `
    <div class="log-line text-muted">&gt; System initialized. Waiting for input image...</div>
    <div class="log-line text-muted">&gt; Ready for local diagnostic classification.</div>
  `;
}

// ============================================================================
// 5. BREED EXPLORER & FILTERING
// ============================================================================
function renderExplorerGrid() {
  const container = document.getElementById("breed-grid-container");
  container.innerHTML = "";
  
  Object.keys(breedsData).forEach(key => {
    const breed = breedsData[key];
    
    const card = document.createElement("div");
    card.className = "breed-card";
    card.setAttribute("data-name", key);
    card.setAttribute("data-category", breed.category);
    card.setAttribute("data-purpose", breed.purpose.includes("Dairy") || breed.purpose.includes("Milch") ? "Milch" : (breed.purpose.includes("Draft") ? "Draft" : "Dual"));
    card.setAttribute("data-origin", breed.origin);
    
    const badgeClass = breed.category === "Cattle" ? "badge-cattle" : "badge-buffalo";
    
    card.innerHTML = `
      <div class="breed-card-img">
        <img src="${breed.image}" alt="${breed.name}">
        <span class="badge ${badgeClass} breed-card-badge">${breed.category} - ${breed.purpose}</span>
      </div>
      <div class="breed-card-body">
        <h4 class="breed-card-title">${breed.name}</h4>
        <span class="breed-card-origin"><i class="fa-solid fa-map-pin text-amber"></i> Origin: ${breed.origin}</span>
        <p class="breed-card-desc">${breed.description.substring(0, 110)}...</p>
        
        <div class="breed-card-stats">
          <div class="card-stat">
            <span class="lbl">Avg Yield</span>
            <span class="val">${breed.milkYield.split(' ')[0]} L</span>
          </div>
          <div class="card-stat">
            <span class="lbl">Fat %</span>
            <span class="val">${breed.fatContent}</span>
          </div>
          <div class="card-stat">
            <span class="lbl">Hump</span>
            <span class="val">${breed.hump.split(' ')[0]}</span>
          </div>
        </div>
        
        <button class="btn btn-secondary btn-sm" onclick="viewBreedDetails('${key}')">
          <i class="fa-solid fa-circle-info"></i> View Detailed Profile
        </button>
      </div>
    `;
    
    container.appendChild(card);
  });
  
  // Filters Event Bindings
  document.getElementById("filter-category").addEventListener("change", filterExplorerBreeds);
  document.getElementById("filter-purpose").addEventListener("change", filterExplorerBreeds);
  document.getElementById("filter-state").addEventListener("change", filterExplorerBreeds);
  document.getElementById("explorer-search").addEventListener("input", filterExplorerBreeds);
  
  document.getElementById("clear-filters-btn").addEventListener("click", () => {
    document.getElementById("filter-category").value = "all";
    document.getElementById("filter-purpose").value = "all";
    document.getElementById("filter-state").value = "all";
    document.getElementById("explorer-search").value = "";
    filterExplorerBreeds();
  });
}

function filterExplorerBreeds() {
  const categoryFilter = document.getElementById("filter-category").value;
  const purposeFilter = document.getElementById("filter-purpose").value;
  const stateFilter = document.getElementById("filter-state").value;
  const searchQuery = document.getElementById("explorer-search").value.toLowerCase();
  
  const cards = document.querySelectorAll(".breed-card");
  
  cards.forEach(card => {
    const name = card.getAttribute("data-name").toLowerCase();
    const cat = card.getAttribute("data-category");
    const purpose = card.getAttribute("data-purpose");
    const origin = card.getAttribute("data-origin");
    
    const matchesCategory = categoryFilter === "all" || cat === categoryFilter;
    const matchesPurpose = purposeFilter === "all" || purpose === purposeFilter;
    const matchesState = stateFilter === "all" || origin === stateFilter;
    
    // Search query matches name or origin or description content
    const breedData = breedsData[card.getAttribute("data-name")];
    const searchMatch = !searchQuery || 
                        name.includes(searchQuery) || 
                        origin.toLowerCase().includes(searchQuery) ||
                        breedData.description.toLowerCase().includes(searchQuery) ||
                        breedData.horns.toLowerCase().includes(searchQuery);
    
    if (matchesCategory && matchesPurpose && matchesState && searchMatch) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

// ============================================================================
// 6. INTERACTIVE MAP ENGINE
// ============================================================================
function initMapEvents() {
  const statePaths = document.querySelectorAll(".state-path");
  
  statePaths.forEach(path => {
    path.addEventListener("click", () => {
      // Toggle active states
      statePaths.forEach(p => p.classList.remove("active"));
      path.classList.add("active");
      
      const stateName = path.getAttribute("data-state");
      selectMapState(stateName);
    });
  });
  
  document.getElementById("filter-explorer-map-btn").addEventListener("click", () => {
    if (activeMapState) {
      switchView("explorer-view");
      
      // Set filter state
      const stateSelect = document.getElementById("filter-state");
      // Map SVG state names to select dropdown values
      if (statesData[activeMapState]) {
        stateSelect.value = activeMapState;
      } else {
        stateSelect.value = "all";
      }
      filterExplorerBreeds();
    }
  });
}

function selectMapState(stateName) {
  activeMapState = stateName;
  const stateInfo = statesData[stateName];
  
  if (!stateInfo) {
    resetMapSelection();
    return;
  }
  
  // Show containers
  document.getElementById("state-details-placeholder").classList.add("hidden");
  document.getElementById("state-details-container").classList.remove("hidden");
  
  // Set details text
  document.getElementById("map-active-state").textContent = stateName;
  document.getElementById("map-state-region").textContent = stateInfo.region;
  document.getElementById("state-context-p").textContent = stateInfo.desc;
  
  // Render Breeds count & list
  document.getElementById("state-breeds-count").textContent = stateInfo.breeds.length;
  
  const listContainer = document.getElementById("state-breeds-list-container");
  listContainer.innerHTML = "";
  
  stateInfo.breeds.forEach(breedKey => {
    const breed = breedsData[breedKey];
    if (breed) {
      const row = document.createElement("div");
      row.className = "map-breed-row";
      row.onclick = () => viewBreedDetails(breedKey);
      
      row.innerHTML = `
        <div class="breed-row-left">
          <i class="fa-solid fa-cow"></i>
          <div>
            <span class="breed-row-name">${breed.name}</span>
            <div class="breed-row-type">${breed.category} - ${breed.purpose}</div>
          </div>
        </div>
        <span class="breed-row-btn">View Profile <i class="fa-solid fa-chevron-right"></i></span>
      `;
      listContainer.appendChild(row);
    }
  });
}

function resetMapSelection() {
  activeMapState = null;
  document.getElementById("state-details-placeholder").classList.remove("hidden");
  document.getElementById("state-details-container").classList.add("hidden");
  
  document.getElementById("map-active-state").textContent = "Select a State";
  document.getElementById("map-state-region").textContent = "Click on highlighted regions of India to see native breeds";
  
  // De-active paths
  document.querySelectorAll(".state-path").forEach(p => p.classList.remove("active"));
}

// ============================================================================
// 7. HEAD-TO-HEAD COMPARISON MATRIX
// ============================================================================
function initComparisonDropdowns() {
  const selectA = document.getElementById("compare-select-a");
  const selectB = document.getElementById("compare-select-b");
  
  selectA.innerHTML = "";
  selectB.innerHTML = "";
  
  Object.keys(breedsData).forEach(key => {
    const breed = breedsData[key];
    
    const optA = document.createElement("option");
    optA.value = key;
    optA.textContent = breed.name;
    selectA.appendChild(optA);
    
    const optB = document.createElement("option");
    optB.value = key;
    optB.textContent = breed.name;
    selectB.appendChild(optB);
  });
  
  // Set initial selections (A = Gir, B = Murrah)
  selectA.value = "Gir";
  selectB.value = "Murrah";
  
  // Register Change Handlers
  selectA.addEventListener("change", () => updateComparisonSide("A", selectA.value));
  selectB.addEventListener("change", () => updateComparisonSide("B", selectB.value));
  
  // Render initial comparison
  updateComparisonSide("A", "Gir");
  updateComparisonSide("B", "Murrah");
}

function updateComparisonSide(side, breedKey) {
  const breed = breedsData[breedKey];
  if (!breed) return;
  
  const lowerSide = side.toLowerCase();
  
  // Update Selector Image & Info
  document.getElementById(`compare-img-${lowerSide}`).src = breed.image;
  document.getElementById(`compare-name-${lowerSide}`).textContent = breed.name;
  document.getElementById(`compare-desc-${lowerSide}`).textContent = breed.description.substring(0, 130) + "...";
  
  const tagEl = document.getElementById(`compare-tag-${lowerSide}`);
  tagEl.textContent = `${breed.category} - ${breed.purpose}`;
  tagEl.className = `compare-badge ${breed.category === 'Cattle' ? 'badge-cattle' : 'badge-buffalo'}`;
  
  // Recalculate comparison metrics
  const selectA = document.getElementById("compare-select-a").value;
  const selectB = document.getElementById("compare-select-b").value;
  
  const breedA = breedsData[selectA];
  const breedB = breedsData[selectB];
  
  // Core parameters limits for bars percentage mapping
  const limits = {
    yield: 25,    // Max 25L
    fat: 9,       // Max 9%
    heat: 10,     // Max 10
    draft: 10,    // Max 10
    weight: 800   // Max 800kg
  };
  
  // Update numerical values display
  document.getElementById("mat-yield-a").textContent = breedA.avgYieldNum.toFixed(1) + " L / day";
  document.getElementById("mat-yield-b").textContent = breedB.avgYieldNum.toFixed(1) + " L / day";
  
  document.getElementById("mat-fat-a").textContent = breedA.avgFatNum.toFixed(1) + "%";
  document.getElementById("mat-fat-b").textContent = breedB.avgFatNum.toFixed(1) + "%";
  
  document.getElementById("mat-heat-a").textContent = breedA.heatTolerance.toFixed(0) + " / 10";
  document.getElementById("mat-heat-b").textContent = breedB.heatTolerance.toFixed(0) + " / 10";
  
  document.getElementById("mat-draft-a").textContent = breedA.draftUtility.toFixed(0) + " / 10";
  document.getElementById("mat-draft-b").textContent = breedB.draftUtility.toFixed(0) + " / 10";
  
  document.getElementById("mat-weight-a").textContent = breedA.avgWeightNum.toFixed(0) + " kg";
  document.getElementById("mat-weight-b").textContent = breedB.avgWeightNum.toFixed(0) + " kg";
  
  // Update Bar Widths
  document.getElementById("mat-bar-yield-a").style.width = (breedA.avgYieldNum / limits.yield * 100) + "%";
  document.getElementById("mat-bar-yield-b").style.width = (breedB.avgYieldNum / limits.yield * 100) + "%";
  
  document.getElementById("mat-bar-fat-a").style.width = (breedA.avgFatNum / limits.fat * 100) + "%";
  document.getElementById("mat-bar-fat-b").style.width = (breedB.avgFatNum / limits.fat * 100) + "%";
  
  document.getElementById("mat-bar-heat-a").style.width = (breedA.heatTolerance / limits.heat * 100) + "%";
  document.getElementById("mat-bar-heat-b").style.width = (breedB.heatTolerance / limits.heat * 100) + "%";
  
  document.getElementById("mat-bar-draft-a").style.width = (breedA.draftUtility / limits.draft * 100) + "%";
  document.getElementById("mat-bar-draft-b").style.width = (breedB.draftUtility / limits.draft * 100) + "%";
  
  document.getElementById("mat-bar-weight-a").style.width = (breedA.avgWeightNum / limits.weight * 100) + "%";
  document.getElementById("mat-bar-weight-b").style.width = (breedB.avgWeightNum / limits.weight * 100) + "%";
}

// ============================================================================
// 8. BREED DETAIL ENCYCLOPEDIA MODAL
// ============================================================================
function viewBreedDetails(breedKey) {
  const breed = breedsData[breedKey];
  if (!breed) return;
  
  activeModalBreed = breedKey;
  activeModalTab = "overview";
  
  // Populate elements
  document.getElementById("modal-breed-img").src = breed.image;
  document.getElementById("modal-breed-scientific").textContent = breed.scientific;
  document.getElementById("modal-breed-name").textContent = breed.name;
  document.getElementById("modal-breed-origin").innerHTML = `<i class="fa-solid fa-map-pin"></i> Native to ${breed.origin}`;
  
  const badgeEl = document.getElementById("modal-breed-badge");
  badgeEl.textContent = `${breed.category} - ${breed.purpose}`;
  badgeEl.className = `badge ${breed.category === 'Cattle' ? 'badge-cattle' : 'badge-buffalo'} modal-badge`;
  
  // Set tab buttons active
  const modalTabBtns = document.querySelectorAll(".modal-tab-btn");
  modalTabBtns.forEach(btn => btn.classList.remove("active"));
  modalTabBtns[0].classList.add("active"); // Set overview active
  
  // Load Overview Tab content
  document.getElementById("modal-desc-p").textContent = breed.description;
  document.getElementById("modal-color").textContent = breed.color;
  document.getElementById("modal-native-tract").textContent = breed.nativeTract;
  
  // Load Traits Tab content
  const traitsList = document.getElementById("modal-traits-list");
  traitsList.innerHTML = "";
  breed.traits.forEach(trait => {
    const li = document.createElement("li");
    li.textContent = trait;
    traitsList.appendChild(li);
  });
  
  // Load Performance Tab content
  document.getElementById("modal-perf-yield").textContent = breed.milkYield;
  document.getElementById("modal-perf-fat").textContent = breed.fatContent;
  document.getElementById("modal-perf-heat").textContent = breed.heatTolerance >= 9 ? "Excellent" : "High";
  document.getElementById("modal-perf-draft").textContent = breed.draftUtility >= 8 ? "Excellent (Heavy Draft)" : (breed.draftUtility >= 5 ? "Medium" : "Low (Dairy breed)");
  
  // Show Overview tab body, hide others
  document.querySelectorAll(".modal-tab-section").forEach(sec => sec.classList.remove("active"));
  document.getElementById("modal-tab-overview").classList.add("active");
  
  // Set link to comparison selector
  document.getElementById("modal-compare-link-btn").onclick = () => {
    closeModal();
    switchView("compare-view");
    
    // Set Breed A dropdown to this breed
    const selectA = document.getElementById("compare-select-a");
    selectA.value = breedKey;
    updateComparisonSide("A", breedKey);
  };
  
  // Open modal window
  document.getElementById("breed-detail-modal").classList.add("active");
}

function switchModalTab(tabId) {
  // Set buttons active
  const modalTabBtns = document.querySelectorAll(".modal-tab-btn");
  modalTabBtns.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("onclick").includes(tabId)) {
      btn.classList.add("active");
    }
  });
  
  // Toggle content bodies
  document.querySelectorAll(".modal-tab-section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(`modal-tab-${tabId}`).classList.add("active");
  activeModalTab = tabId;
}

function closeModal() {
  document.getElementById("breed-detail-modal").classList.remove("active");
  activeModalBreed = null;
}
