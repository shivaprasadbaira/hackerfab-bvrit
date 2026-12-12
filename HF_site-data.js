/**
 * HackerFab BVRIT — Replicated IITB Technical Site Data
 * ------------------------------------------------------------------
 * Cleanly structured with ZERO personal team member names.
 * Replace [EDIT: ...] placeholders whenever your BVRIT details & photos are ready.
 */

window.BVRIT_SITE = {
  lab: {
    brandSlug: "hackerfabbvrit",
    dateline: "BVRIT NARSAPUR  ·  DESIGN | BUILD | FABRICATE  ·  STUDENT CHIP FAB",
    heroHeadline: "Open-source<br>student-built<br>semiconductor fab",
    heroTagline: "We build open-source semiconductor fabrication tools to make hands-on chip fabrication accessible to students at BVRIT.",
    email: "[EDIT: hackerfabbvrit@bvrit.ac.in]",
    address: "B V Raju Institute of Technology (BVRIT), Narsapur, Telangana",
    phone: "[EDIT: Lab Phone / Dept Extension]",
    socials: {
      linkedin: "#contact",
      email: "mailto:hackerfabbvrit@bvrit.ac.in",
      x: "#contact",
      instagram: "#contact"
    }
  },

  collage: [
    {
      main: true,
      src: "machine_concept_render.jpg",
      alt: "HackerFab BVRIT Stepper Architecture",
      title: "Maskless Lithography Goal",
      caption: "DLP 405 nm + 10× Objective stepper planned on ₹1.92L–₹3.0L budget."
    },
    {
      src: "iitb_bench_setup.jpeg",
      alt: "IITB Reference Horizontal Bench",
      title: "IITB litho-v1 Reference",
      caption: "Horizontal optical bench reference from HackerFab IIT Bombay."
    },
    {
      src: "iitb_optics_assembly.jpeg",
      alt: "DLP + CNC Tubes + Basler Camera",
      title: "Coaxial Alignment Optics",
      caption: "TI DLP connected via black CNC lens tubes to Cube 15 and camera."
    },
    {
      src: "iitb_cnc_parts.jpeg",
      alt: "CNC M27x1.5 Lens Tubes",
      title: "Local CNC M27×1.5 Tubes",
      caption: "Custom Hyderabad CNC parts 1–15 replacing ₹65k+ imported tubes."
    }
  ],

  roadmapTools: [
    {
      statusClass: "completed",
      statusText: "Completed",
      img: "",
      placeholder: "[ADD BVRIT TUBE FURNACE PHOTO LATER]",
      title: "Tube Furnace",
      desc: "Built by HackerFab BVRIT for thermal SiO₂ dielectric oxidation and 130 °C wafer dehydration bakes. [EDIT: add °C & tube specs]"
    },
    {
      statusClass: "completed",
      statusText: "Completed",
      img: "",
      placeholder: "[ADD BVRIT SPIN COATER PHOTO LATER]",
      title: "Spin Coater",
      desc: "Built by HackerFab BVRIT for uniform S1813 photoresist coating (500 RPM 10 s → 4000 RPM 45 s). [EDIT: add RPM & controller details]"
    },
    {
      statusClass: "in-progress",
      statusText: "In Progress",
      img: "iitb_bench_setup.jpeg",
      title: "Maskless Lithography (V1)",
      desc: "TI DLPDLCR471TPEVM + 405 nm UV LED + Edmund 10× (#5386) + #45377 plate + CNC M27×1.5 tubes (2–5 µm target)."
    },
    {
      statusClass: "in-progress",
      statusText: "Ready Next",
      img: "res_target_1920x1080.png",
      title: "Milestone 1 Targets & IDE",
      desc: "1920 × 1080 resolution test bars & single-layer IDE / Van der Pauw structures developed in MF-319."
    },
    {
      statusClass: "planned",
      statusText: "Planned",
      img: "machine_concept_render.jpg",
      title: "Vertical V2.1+ Upgrade",
      desc: "Mount Parts 1–15 vertically on a 2040 aluminum V-slot gantry with tennis-ball feet & vacuum damper."
    },
    {
      statusClass: "planned",
      statusText: "Planned",
      img: "ide_van_der_pauw_1920x1080.png",
      title: "NMOS Transistors",
      desc: "Full multi-layer gate, source/drain & metal contact patterning uniting Furnace + Spin Coater + Stepper."
    }
  ],

  timeline: [
    {
      type: "technical",
      badge: "T4",
      date: "Current Phase",
      title: "Lithography V1 BOM, Optics & 3D Simulator Locked",
      desc: "Replicated IITB litho-v1 ₹1.92L core BOM + ₹3.0L BVRIT build plan, generated Milestone 1 1920 × 1080 masks, and built interactive 3D walkthrough."
    },
    {
      type: "community",
      badge: "C2",
      date: "Active Planning",
      title: "7-Subsystem Lab Workflow & Hyderabad CNC Plan",
      desc: "Organized parallel work across Optics, DLP UV mod, M27×1.5 Balanagar CNC machining, GRBL stage, Software UI, and Wet Chemistry."
    },
    {
      type: "technical",
      badge: "T2",
      date: "Milestone Completed",
      title: "Spin Coater Built at BVRIT",
      desc: "Completed programmable photoresist spin coater ready for S1813 resist deposition. [EDIT: add exact completion month/year & specs]"
    },
    {
      type: "technical",
      badge: "T1",
      date: "Milestone Completed",
      title: "Tube Furnace Built at BVRIT",
      desc: "Completed thermal tube furnace for growing SiO₂ on test silicon wafers. [EDIT: add exact completion month/year & temperature details]"
    },
    {
      type: "event",
      badge: "F0",
      date: "Founded",
      title: "HackerFab BVRIT Initiated",
      desc: "Launched student-led open-source semiconductor lab at BVRIT Narsapur inspired by HackerFab IIT Bombay and CMU Hacker Fab."
    }
  ],

  dmdPresets: {
    dlp471tp_native: { label: "TI DLPDLCR471TPEVM (0.47\" 1080p Physical)", w: 1920, h: 1080, pitch: 5.4 },
    dlp3010: { label: "TI DLPDLCR3010EVM-G2 (0.3\" 720p Physical)", w: 1280, h: 720, pitch: 5.4 },
    dlp471tp_xpr: { label: "TI DLP471TP (4K XPR Shifted Grid)", w: 3840, h: 2160, pitch: 2.7 }
  },

  objectivePresets: [
    { label: "Edmund 10× DIN Plan (#5386, NA 0.25)", mag: 10, na: 0.25 },
    { label: "4× Plan Objective (NA 0.10)", mag: 4, na: 0.10 },
    { label: "20× Plan Objective (NA 0.40)", mag: 20, na: 0.40 }
  ],

  docsTabs: [
    {
      id: "working",
      title: "1. Light Path & Working",
      tag: "Optics",
      html: `
        <h3>End-to-End 405 nm Light Path</h3>
        <p>Maskless photolithography projects dynamic <code>1920 × 1080</code> images off a Digital Micromirror Device (DMD) backward through a <code>10×</code> microscope objective—eliminating glass photomasks.</p>
        <ul>
          <li><strong>Inside TI DLPDLCR471TPEVM:</strong> <code>405 nm UV LED</code> (Blue port) → <code>Condenser + Blue Dichroic</code> → <code>RTIR Prism</code> → <code>DMD Mirrors (±17°)</code> → OFF rays dumped to internal <em>Beam Dump</em>, ON rays exit front window.</li>
          <li><strong>Outside Custom Optics (Parts 1–15):</strong> CNC Tubes <code>1–6</code> → <code>Cube 15</code> with 45° plate beamsplitter (<code>Edmund #45377, 25R/75T</code>) → Tubes <code>12–14 (RMS adapter)</code> → backward through <code>10× Edmund Objective (#5386)</code> → Silicon Wafer (<code>S1813</code> resist).</li>
          <li><strong>Shrink Math:</strong> <code>5.4 µm</code> DMD pitch ÷ <code>10×</code> = <code>0.54 µm/px</code>. Full frame = <code>1.037 × 0.583 mm</code> (<code>0.605 mm²</code>), cleanly printing <code>2–5 µm</code> wires above the <code>0.99 µm</code> Rayleigh diffraction limit.</li>
        </ul>
      `
    },
    {
      id: "dlpmod",
      title: "2. TI DLP 405 nm Mod",
      tag: "EVM Guide",
      html: `
        <h3>Modifying TI DLPDLCR471TPEVM Safely</h3>
        <ol>
          <li><strong>Remove ONLY the Blue LED:</strong> Dichroic filters inside only pass <code>405–465 nm</code> through the Blue port. Leave Red &amp; Green LEDs installed to keep dust out and turn them OFF via <code>DLPDLC-GUI</code>.</li>
          <li><strong>Preserve Sealed RTIR Prism &amp; Black Plastic Spacer:</strong> Never open the RTIR prism block. Gently warm the Blue LED board to rescue its black plastic focal spacer collar and glue it onto your copper-core <code>405/410 nm</code> PCB.</li>
          <li><strong>Remove Front Projection Lens:</strong> Unscrew TI's room projection lens and bolt CNC Plate <code>1+2</code> straight onto the opening.</li>
          <li><strong>Drop LED Drive Current FIRST:</strong> Default TI firmware pushes up to <code>1023 (~4A)</code>. Lower current in <strong>TI <code>DLPDLC-GUI</code></strong> (e.g. CMU ~<code>150</code>) or use an external constant-current driver gated via Arduino <code>M3/M5</code>.</li>
        </ol>
      `
    },
    {
      id: "cnc",
      title: "3. CNC Tubes & Software",
      tag: "Parts 1–15",
      html: `
        <h3>Where CNC Machining Is Used &amp; 5 Software Tools</h3>
        <p><strong>CNC Lathe + VMC (Balanagar/Jeedimetla):</strong> Uses IITB's fixed <code>25.5 mm</code> bore <code>litho_machining_m27x1.5</code> CAD files + matte black anodizing for Parts <code>1–15</code> (<code>1–6</code> DLP arm, <code>15</code> cutaway beamsplitter cube, <code>7–11</code> Basler C-mount arm, <code>12–14</code> RMS objective arm).</p>
        <h4>5 Required Softwares</h4>
        <ul>
          <li><strong>KLayout:</strong> Draws chip GDSII layouts exported as <code>0.54 µm/px</code> images.</li>
          <li><strong>Python (generate_test_patterns.py):</strong> Auto-creates <code>1920 × 1080</code> bar targets, dose matrices, and IDE dies.</li>
          <li><strong>TI DLPDLC-GUI:</strong> Controls projector USB current &amp; locks <code>1:1</code> HDMI pixels (XPR off).</li>
          <li><strong>GRBL Firmware (Arduino + CNC Shield):</strong> Moves XYZ steppers (<code>$100–$102</code>), homes (<code>$22=1</code>), and toggles UV via <code>M3/M5</code>.</li>
          <li><strong>Basler Pylon + litho-ui / Lithographer.py:</strong> Streams live camera crosshairs under safe amber light and runs automated Flash → Step → Flash tiling.</li>
        </ul>
      `
    },
    {
      id: "recipes",
      title: "4. SOP, MF-319 & Masks",
      tag: "Chemistry",
      html: `
        <h3>Process Flow (Tube Furnace → Spin Coater → Stepper → MF-319)</h3>
        <ul>
          <li><strong>Prep:</strong> Grow <code>150–300 nm SiO₂</code> in BVRIT Tube Furnace, cleave 2-inch wafer into <code>10 × 10 mm</code> dies, dehydration bake <code>130 °C / 5 min</code>.</li>
          <li><strong>Spin &amp; Bake:</strong> Coat <code>S1813</code> on BVRIT Spin Coater (<code>500 RPM 10s → 4000 RPM 45s</code>), soft bake <code>90 °C / 3 min</code>. Test focus first on ₹300 <code>405 nm</code> dry film!</li>
          <li><strong>Safe Alignment &amp; Expose:</strong> Focus with <code>590–630 nm</code> Amber LED (UV OFF) within <code>±3.24 µm</code> DoF, adjust small Red→UV Z offset, expose <code>~8 s</code> per tile (<code>50–100 mJ/cm²</code>).</li>
          <li><strong>MF-319 Develop:</strong> Clear <code>~2.14% wt TMAH</code> (metal-ion-free, <code>0.237 N</code>, <code>pH &gt; 13</code>) washes UV-hit S1813 cleanly in <code>45–60 s</code>. Wear <code>OD4+ 405 nm</code> goggles &amp; nitrile gloves.</li>
        </ul>
        <div class="pattern-grid">
          <div class="pattern-card">
            <img src="res_target_1920x1080.png" alt="Resolution Target">
            <h5>Resolution Bars (0.54–10.8 µm)</h5>
            <p>1 to 20 px test bars verifying 2–5 µm clearing.</p>
          </div>
          <div class="pattern-card">
            <img src="ide_van_der_pauw_1920x1080.png" alt="IDE and Van der Pauw">
            <h5>IDE (8.1 µm) &amp; Van der Pauw</h5>
            <p>Single-shot 1.037 × 0.583 mm device mask.</p>
          </div>
        </div>
      `
    },
    {
      id: "papers",
      title: "5. Research Proof Papers",
      tag: "Faculty",
      html: `
        <h3>Peer-Reviewed Validation</h3>
        <ul>
          <li><strong>CMU Hacker Fab (2025/2026):</strong> <em>A low-cost, open-source maskless photolithography stepper for microfabrication</em> — &lt; 2 µm resolution, 5 µm NMOS (<a href="https://arxiv.org/abs/2510.15082" target="_blank" rel="noopener">arXiv:2510.15082</a>)</li>
          <li><strong>HackerFab IITB (litho-v1):</strong> &lt; ₹2L Indian build (<a href="https://hackerfabiitb.gitbook.io/" target="_blank" rel="noopener">hackerfabiitb.gitbook.io</a>)</li>
          <li><strong>Galiullin et al., Micromachines (2024):</strong> 2 µm / 5 µm DLP matrix stepper (<a href="https://doi.org/10.3390/mi15010039" target="_blank" rel="noopener">doi:10.3390/mi15010039</a>)</li>
          <li><strong>Naiser et al., RSI (2006):</strong> 3.5 µm TI DMD projection (<a href="https://doi.org/10.1063/1.2213152" target="_blank" rel="noopener">doi:10.1063/1.2213152</a>)</li>
          <li><strong>Love &amp; Whitesides, Langmuir (2001):</strong> Backward microscope projection (<a href="https://doi.org/10.1021/la010655t" target="_blank" rel="noopener">doi:10.1021/la010655t</a>)</li>
          <li><strong>Wu et al., Small Methods (2025):</strong> Maskless microelectrodes &amp; FETs (<a href="https://doi.org/10.1002/smtd.202501336" target="_blank" rel="noopener">doi:10.1002/smtd.202501336</a>)</li>
        </ul>
      `
    }
  ],

  bomIITB2L: [
    { id: 1, group: "IITB Core", item: "TI DLPDLCR471TPEVM (0.47\" 1080p/4K DMD)", qty: 1, cost: 110000, status: "Verify Quote (1,14,537 Mouser)", vendor: "Mouser India / DigiKey", url: "https://www.mouser.in/en/ProductDetail/Texas-Instruments/DLPDLCR471TPEVM?" },
    { id: 2, group: "IITB Core", item: "Edmund 10X DIN Plan Objective (#5386, NA 0.25)", qty: 1, cost: 20178, status: "Verified Catalog", vendor: "Edmund Optics India", url: "https://www.edmundoptics.in/p/10x-din-plan-commercial-grade-objective/5386" },
    { id: 3, group: "IITB Core", item: "Edmund 25×25 mm 25R/75T Plate Beamsplitter (#45377)", qty: 1, cost: 6357, status: "Verified Catalog", vendor: "Edmund Optics India", url: "https://www.edmundoptics.in/p/25-x-25mm-25R75T-AR-Coated-Plate-Beamsplitter/45377" },
    { id: 4, group: "IITB Core", item: "Basler Ace USB3 C-Mount Scientific Camera", qty: 1, cost: 10000, status: "Needs Quote", vendor: "Basler India / Vision Dealer", url: "" },
    { id: 5, group: "IITB Core", item: "Precision XYZ Linear Stage (40 mm / 60 mm)", qty: 1, cost: 7000, status: "Needs Link", vendor: "Amazon.in / Robu.in / Holmarc", url: "" },
    { id: 6, group: "IITB Core", item: "NEMA 28 Stepper Motors (×3)", qty: 3, cost: 2100, status: "Verified IITB Link", vendor: "Amazon India", url: "https://amzn.in/d/00fimvk9" },
    { id: 7, group: "Missing HW", item: "KTron 410–420 nm 3W UV LEDs (×5) + Copper Star PCB", qty: 5, cost: 550, status: "Ktron ₹104.43/pc + Est.", vendor: "Ktron.in / Robu.in", url: "" },
    { id: 8, group: "Missing HW", item: "UV Constant-Current Driver (M3/M5) + Heatsink + Fan", qty: 1, cost: 2950, status: "Needs Link", vendor: "Robu.in / Evelta", url: "" },
    { id: 9, group: "Missing HW", item: "CNC Lens Tubes & Cube 15 (Parts 1–15, 25.5 mm fix)", qty: 15, cost: 15000, status: "Needs Local Quote", vendor: "Hyderabad CNC (Balanagar)", url: "https://github.com/hackerfabiitb/litho_machining_m27x1.5" },
    { id: 10, group: "Missing HW", item: "Arduino Uno + CNC Shield V3 + 3× TMC2209 + Limits", qty: 1, cost: 2800, status: "Needs Link", vendor: "Robu.in / Evelta", url: "" },
    { id: 11, group: "Missing HW", item: "12V / 24V DC Power Supply + Cables", qty: 1, cost: 1700, status: "Needs Link", vendor: "Robu.in / Amazon.in", url: "" },
    { id: 12, group: "Missing HW", item: "Mini Vacuum Pump + Hose + Buffer + Tip-Tilt Chuck", qty: 1, cost: 3500, status: "Needs Link", vendor: "Amazon.in / Local CNC", url: "" },
    { id: 13, group: "Missing HW", item: "C-Mount Lens + 590–630 nm Amber LED + 450 nm LP Filter", qty: 1, cost: 4000, status: "Needs Link", vendor: "Holmarc / Robu.in", url: "" },
    { id: 14, group: "Missing HW", item: "Amber UV Acrylic Enclosure + 4× OD4+ 405 nm Goggles", qty: 1, cost: 5500, status: "Needs Quote", vendor: "Hyderabad Acrylic / Safety", url: "" }
  ],

  bomBVRIT3L: [
    { id: 1, wave: "Wave 1", item: "TI DLPDLCR471TPEVM (0.47\" 1080p/4K DMD Module)", exGst: 114537, inclGst: 135154, vendor: "Mouser India / DigiKey", basis: "Verified Catalog" },
    { id: 2, wave: "Wave 2", item: "Ktron 405/410nm UV LEDs (or SST-10-UV) + CC Driver + Heatsink", exGst: 3500, inclGst: 4130, vendor: "Ktron.in / Mouser / Robu.in", basis: "Catalog + Est." },
    { id: 3, wave: "Wave 1", item: "Edmund 10X DIN Plan Objective (#5386)", exGst: 20178, inclGst: 23810, vendor: "Edmund Optics India", basis: "Verified Catalog" },
    { id: 4, wave: "Wave 1", item: "Edmund 25×25 mm 25R/75T Plate Beamsplitter (#45377)", exGst: 6357, inclGst: 7501, vendor: "Edmund Optics India", basis: "Verified Catalog" },
    { id: 5, wave: "Wave 2", item: "C-Mount Lens + 590–630 nm Amber Safelight + 450 nm LP", exGst: 4000, inclGst: 4720, vendor: "Holmarc / Robu.in", basis: "Estimated" },
    { id: 6, wave: "Wave 1", item: "Basler Ace USB3 C-Mount Camera (or IMX Industrial)", exGst: 19000, inclGst: 22420, vendor: "Basler India / Vision", basis: "Estimated" },
    { id: 7, wave: "Wave 2", item: "CNC Tubes & Cube 15 (Parts 1–15, 25.5 mm fix) + Black Anodizing", exGst: 12000, inclGst: 14160, vendor: "Hyderabad CNC (Balanagar)", basis: "Estimated" },
    { id: 8, wave: "Wave 2", item: "2040/4040 V-Slot Vertical Gantry + Tennis-Ball Feet", exGst: 8000, inclGst: 9440, vendor: "Robu.in / MakerBazaar", basis: "Estimated" },
    { id: 9, wave: "Wave 2", item: "40/60 mm Precision XYZ Stage + Fine-Z + Tip-Tilt Chuck", exGst: 20000, inclGst: 23600, vendor: "Amazon.in / Holmarc / CNC", basis: "Estimated" },
    { id: 10, wave: "Wave 2", item: "3× NEMA Steppers + Arduino + CNC Shield + TMC2209 + PSU", exGst: 6500, inclGst: 7670, vendor: "Amazon.in / Robu.in / Evelta", basis: "IITB BOM + Est." },
    { id: 11, wave: "Wave 2", item: "Amber UV Shield + 4× OD4+ 405 nm Safety Goggles", exGst: 5500, inclGst: 6490, vendor: "Acrylic / Safety Dealer", basis: "Estimated" },
    { id: 12, wave: "Wave 3", item: "S1813 Photoresist + MF-319 Developer + Acetone/IPA + N₂", exGst: 28000, inclGst: 33040, vendor: "Prolyx Bengaluru / Merck", basis: "Estimated" },
    { id: 13, wave: "Wave 2", item: "2-in Si Wafers + Glass Slides + PID Hotplate + 1951 USAF", exGst: 12000, inclGst: 14160, vendor: "Prolyx / Amazon.in / Lab", basis: "Deduct if owned" }
  ]
};
