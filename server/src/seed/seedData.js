import bcrypt from "bcryptjs";
import Solution from "../models/Solution.js";
import Client from "../models/Client.js";
import CableProduct from "../models/CableProduct.js";
import User from "../models/User.js";
import { TECHNICAL_DATA } from "./technicalData.js";

export const SOLUTIONS_SEED = [
  {
    slug: "vms",
    order: 1,
    eyebrow: "Module 01 • Video Management",
    tabLabel: "01. Video Surveillance System (VMS)",
    title: "Video Management Surveillance System",
    summary:
      "End-to-end field capture and centralized control room management integrating fixed analog, digital, and IP PTZ cameras with Network Storage Managers, video walls, and GIS mapping.",
    highlights: [
      "PTZ & Fixed Outdoor / Indoor IP and Analog cameras",
      "IR Illuminators, LED/SV Illumination, Media Converters & Power Supplies",
      "Control Room System Manager, Network Storage Manager & Video Wall",
      "VMS Software with Mapping, Alarm Management & Remote Monitoring",
      "Direct operational interface with PIDS and Under Vehicle Surveillance Systems"
    ],
    specColumns: [
      {
        heading: "On Field Deployment",
        items: [
          "PTZ Outdoor / Indoor IP Cameras",
          "Fixed Outdoor / Indoor IP Cameras",
          "Existing Analog / IP Camera Integration",
          "Media Converters & Power Supplies",
          "IR Illuminators & LED/SV Illumination Systems"
        ]
      },
      {
        heading: "In Control Room",
        items: [
          "System Manager & Network Storage Manager",
          "Video Console Displays / Workstations",
          "VMS Software + Mapping + Alarm Management",
          "Video Wall & Remote Monitoring Stations",
          "L2 / L3 Ethernet Switches & Networks"
        ]
      }
    ],
    photoSlot: {
      file: "/images/sol-vms.jpg",
      badge: "Photo Slot • VMS",
      title: "Pelco IP Cameras & VMS Video Wall",
      hint: "Recommended: 1200 x 900 px IP PTZ cameras or control room console"
    },
    detailRoute: "/solutions#vms"
  },
  {
    slug: "acs",
    order: 2,
    eyebrow: "Module 02 • Identity & Entry Governance",
    tabLabel: "02. Access Control Systems",
    title: "Biometric, RFID & iButton Access Control",
    summary:
      "Multi-layer physical and electronic access governance engineered for sensitive multi-building campuses with strict zone clearance and multiple entry/exit checkpoints.",
    highlights: [
      "Biometric, RFID, and iButton credential authentication",
      "Multi-building access zoning and audit trail logging",
      "Seamless alarm and camera-popup linkage with VMS",
      "Scalable from single establishments to multi-thousand-acre campuses"
    ],
    specColumns: [
      {
        heading: "Authentication Technologies",
        items: [
          "Biometric Fingerprint & Identity Verification",
          "RFID Proximity & Smart Card Readers",
          "iButton High-Security Token Readers"
        ]
      },
      {
        heading: "System Integration",
        items: [
          "Centralized Credential & Clearance Policy",
          "Event-Linked Video Popups in VMS",
          "Multi-Layer Facility Zoning & Audit Logs"
        ]
      }
    ],
    photoSlot: {
      file: "/images/sol-acs.jpg",
      badge: "Photo Slot • Access Control",
      title: "Biometric / RFID / iButton Access Readers",
      hint: "Recommended: 1200 x 900 px access control turnstiles or readers"
    },
    detailRoute: "/solutions#acs"
  },
  {
    slug: "cuvss",
    order: 3,
    eyebrow: "Module 03 • Vehicular Gate Screening",
    tabLabel: "03. Under Vehicle Surveillance (CUVSS)",
    title: "Colour Under Vehicle Surveillance System",
    summary:
      "High-resolution optical inspection instrument enabling security operators to rapidly screen vehicle undercarriages—outperforming hand-held mirrors, inspection pits, and conventional camera systems.",
    highlights: [
      "Detects hidden Explosive Devices, Firearms, Contraband & People",
      "High-clarity colour undercarriage imaging at checkpoint speed",
      "Optional touch-screen View Station for security booths or mobile posts",
      "Direct operational interface with Video Surveillance Systems"
    ],
    specColumns: [
      {
        heading: "Detects Hidden Threats",
        items: [
          "Explosive Devices & Improvised Payloads",
          "Concealed Firearms & Weapons",
          "Contraband & Illegal Goods",
          "Unauthorized Personnel / Stowaways"
        ]
      },
      {
        heading: "Deployment & Control",
        items: [
          "Optional Touch-Screen View Station",
          "Fixed Security Booth or Mobile Command Post",
          "Direct Interface with Video Surveillance (VMS)"
        ]
      }
    ],
    photoSlot: {
      file: "/images/sol-cuvss.jpg",
      badge: "Photo Slot • CUVSS",
      title: "CUVSS Ramp & Touch-Screen View Station",
      hint: "Recommended: 1200 x 900 px vehicle undercarriage inspection bay"
    },
    detailRoute: "/solutions#cuvss"
  },
  {
    slug: "pids",
    order: 4,
    eyebrow: "Module 04 • Fence & Boundary Defence",
    tabLabel: "04. Perimeter Intrusion Detection (PIDS)",
    title: "Perimeter Intrusion Detection System",
    summary:
      "Digital microphonic cable fence disturbance sensor utilizing UV-resistant triboelectric transducer cable and a microprocessor-based dual-zone DSP to detect cut, climb, or lift intrusion attempts.",
    highlights: [
      "Works on chain-link, expanded-metal, and welded-mesh fences",
      "Adaptive algorithms & ambient signal compensation eliminate false alarms",
      "Distinguishes and independently masks cut vs. climb intrusions",
      "Operates standalone or integrated into centralized control rooms"
    ],
    specColumns: [
      {
        heading: "Sensor & Fence Compatibility",
        items: [
          "Chain-link, expanded-metal & welded-mesh fences",
          "Detects minute flexing from cut, climb, or lift attempts",
          "UV-resistant triboelectric transducer cable",
          "Standalone or centralized control room operation"
        ]
      },
      {
        heading: "Dual-Zone DSP Intelligence",
        items: [
          "Adaptive algorithms & ambient signal compensation",
          "Selectable common-mode rejection for false-alarm immunity",
          "Identifies & separates cut vs. climb intrusion signatures",
          "Independent thresholds & masking per intrusion type"
        ]
      }
    ],
    photoSlot: {
      file: "/images/sol-pids.jpg",
      badge: "Photo Slot • PIDS",
      title: "Triboelectric Fence Sensor & Dual-Zone DSP",
      hint: "Recommended: 1200 x 900 px perimeter fence sensor installation"
    },
    detailRoute: "/solutions#pids"
  },
  {
    slug: "cod",
    order: 5,
    eyebrow: "Module 05 • Non-Contact Body Screening",
    tabLabel: "05. Concealed Object Detection (COD)",
    title: "Concealed Object Detection System (GEN 2)",
    summary:
      "GEN 2 real-time imaging technology enabling security screeners to identify metallic and non-metallic objects hidden under clothing quickly and respectfully without physical contact.",
    highlights: [
      "Uncovers explosives, liquids, gels, Class A narcotics & currency stacks",
      "Identifies threats missed by conventional metal detectors",
      "Small footprint integrating easily with existing entry checkpoints",
      "Eliminates profiling and ineffective random screening"
    ],
    specColumns: [
      {
        heading: "Uncovers Non-Metallic Threats",
        items: [
          "Explosive Materials & Components",
          "Concealed Liquids & Gels",
          "Class A Narcotics & Contraband",
          "Stacks of Currency & Metallic Weapons"
        ]
      },
      {
        heading: "Operational Advantages",
        items: [
          "Real-time subject imaging for secondary screening",
          "Small footprint integrating easily with existing checkpoints",
          "Eliminates profiling and ineffective random screening"
        ]
      }
    ],
    photoSlot: {
      file: "/images/sol-cod.jpg",
      badge: "Photo Slot • COD",
      title: "GEN 2 Concealed Object Screening Unit",
      hint: "Recommended: 1200 x 900 px real-time body screening checkpoint"
    },
    detailRoute: "/solutions#cod"
  },
  {
    slug: "network",
    order: 6,
    eyebrow: "Module 06 • High-Availability Connectivity",
    tabLabel: "06. Communication Backbone Network",
    title: "Communication Networks & Quick Reaction",
    summary:
      "Resilient campus-wide data transport linking perimeter sensors, gate checkpoints, and IP camera clusters to centralized command centers using Fiber Optic, Ethernet, Coaxial, and Wireless links.",
    highlights: [
      "Fiber Optic Cable (FOC), L2/L3 Managed Ethernet, Coaxial & Wireless links",
      "Redundant topologies for continuous surveillance telemetry",
      "Quick Reaction Solutions for rapid incident verification & dispatch",
      "Specialized 3rd-party subsystem interfacing"
    ],
    specColumns: [
      {
        heading: "Network Transport",
        items: [
          "Fiber Optic Cable (FOC) Campus Rings",
          "L2 / L3 Ethernet Switching Backbones",
          "Coaxial & Point-to-Point Wireless Links"
        ]
      },
      {
        heading: "Integration & Response",
        items: [
          "Quick Reaction Solutions",
          "Custom 3rd-Party Subsystem Interfacing",
          "Multi-Building Alarm & Telemetry Synchronization"
        ]
      }
    ],
    photoSlot: {
      file: "/images/sol-network.jpg",
      badge: "Photo Slot • Network",
      title: "FOC / Ethernet / Wireless Backbone",
      hint: "Recommended: 1200 x 900 px fiber optic patch rack or wireless mast"
    },
    detailRoute: "/solutions#network"
  },
  {
    slug: "cables",
    order: 7,
    eyebrow: "Module 07 • Group Manufacturing (Est. 1986)",
    tabLabel: "07. Specialty Data & Coaxial Cables",
    title: "Techno Cables Pvt. Ltd. — Specialty Cables",
    summary:
      "Manufactured in-house by our sister unit Techno Cables Pvt. Ltd. (established 1986, approved by LSCO Defence, C-DOT, TEC & CACT): RF coaxial cables up to 1.5 GHz, flexible control cords, shielded instrumentation cables, PTFE wires, and connectorized RF assemblies.",
    highlights: [
      "Single/Double Screened, Armoured, Twin-Axial, Tri-Axial & PTFE Coaxials",
      "Flexible Control Cords (0.5 / 0.75 / 1.0 mm², 3 to 100 cores)",
      "Shielded Multi-Pair Instrumentation & Computer Data Cables",
      "RF & Nuclear Instrumentation (NIM-CAMAC / Lemo / MINAX) Cable Assemblies"
    ],
    specColumns: [
      {
        heading: "Cable Families",
        items: [
          "Coaxial Cables (RG 6/U to RG 405/U, Tri-Axial & HF)",
          "Control & Instrumentation Cables (PE / PVC / PTFE)",
          "Ex-Stock CCTV, Armoured & Multi-Core Cables"
        ]
      },
      {
        heading: "Approvals & Quality Lab",
        items: [
          "Approved by LSCO (Defence), C-DOT, TEC (DOT), CACT (DOT)",
          "In-house Tektronix TDR, Network Analyzer & FRLS Lab",
          "Manufacturing Units 1 & 2 + Full Test Reports"
        ]
      }
    ],
    photoSlot: {
      file: "/images/sol-cables.jpg",
      badge: "Photo Slot • Specialty Cables",
      title: "Coaxial, Instrumentation & RF Cable Assemblies",
      hint: "Recommended: 1200 x 900 px Techno Cables coils & connector assemblies"
    },
    detailRoute: "/cables"
  }
];

export const CLIENTS_SEED = [
  { code: "01", name: "Research Centre Imarat (RCI)", department: "DRDO, Govt. of India", city: "Hyderabad", sector: "defence", sectorLabel: "Defence R&D", logoPath: "/images/clients/rci.jpg" },
  { code: "02", name: "Gallium Arsenide Enabling Technologies Center (GAETEC)", department: "DRDO, Govt. of India", city: "Hyderabad", sector: "defence", sectorLabel: "Defence R&D", logoPath: "/images/clients/gaetec.png" },
  { code: "03", name: "Centre for High Energy Systems & Sciences (CHESS)", department: "DRDO, Govt. of India", city: "Hyderabad", sector: "defence", sectorLabel: "Defence R&D", logoPath: "/images/clients/chess.png" },
  { code: "04", name: "CCE R&D Estates", department: "DRDO, Govt. of India", city: "Hyderabad", sector: "defence", sectorLabel: "Defence R&D", logoPath: "/images/clients/cce.png" },
  { code: "05", name: "Advanced Data Processing Research Institute (ADRIN)", department: "Dept. of Space, Govt. of India", city: "Hyderabad", sector: "defence", sectorLabel: "Space Research", logoPath: "/images/clients/adrin.png" },
  { code: "06", name: "SHAR Centre", department: "Dept. of Space, Govt. of India", city: "Sriharikota", sector: "defence", sectorLabel: "Space Launch Center", logoPath: "/images/clients/shar.png" },
  { code: "07", name: "Mangalore Refinery & Petrochemicals Ltd. (MRPL)", department: "ONGC", city: "Mangalore", sector: "energy", sectorLabel: "Oil & Refining", logoPath: "/images/clients/mrpl.jpg" },
  { code: "08", name: "Indian Oil Corporation Ltd. (IOCL)", department: "ONGC / Energy PSU", city: "Tamil Nadu", sector: "energy", sectorLabel: "Oil & Energy", logoPath: "/images/clients/iocl.jpg" },
  { code: "09", name: "Electronics Corporation of India Ltd. (ECIL)", department: "Dept. of Atomic Energy, Govt. of India", city: "Hyderabad", sector: "energy", sectorLabel: "Atomic Energy", logoPath: "/images/clients/ecil.png" },
  { code: "10", name: "National Technical Research Organisation (NTRO)", department: "CMSA, Govt. of India", city: "New Delhi", sector: "energy", sectorLabel: "National Technical Research", logoPath: "/images/clients/ntro.jpg" },
  { code: "11", name: "BHEL-GE Gas Turbine Services Pvt. Ltd.", department: "Power Generation Joint Venture", city: "Hyderabad", sector: "industrial", sectorLabel: "Power & Turbines", logoPath: "/images/clients/bhel_ge.png" },
  { code: "12", name: "ABB India Ltd.", department: "Power & Automation Technologies", city: "Bengaluru", sector: "industrial", sectorLabel: "Industrial Automation", logoPath: "/images/clients/abb.png" },
  { code: "13", name: "Nirlab Technologies Pvt. Ltd.", department: "Enterprise Technology", city: "Bengaluru", sector: "industrial", sectorLabel: "Technology", logoPath: "/images/clients/nirlab.png" },
  { code: "14", name: "Schneider Electric India Pvt. Ltd.", department: "Industrial & Energy Automation", city: "Cochin", sector: "industrial", sectorLabel: "Energy Management", logoPath: "/images/clients/schneider.png" },
  { code: "15", name: "Vidyaniketan Public School", department: "Campus Security & Surveillance", city: "Bengaluru", sector: "industrial", sectorLabel: "Education", logoPath: "/images/clients/vidyaniketan.png" },
  { code: "16", name: "Radiv Global", department: "Corporate Infrastructure", city: "Hyderabad", sector: "industrial", sectorLabel: "Enterprise", logoPath: "/images/clients/radiv.jpg" },
  { code: "17", name: "Premier Alloys & Chemicals Pvt. Ltd.", department: "Industrial Manufacturing", city: "Hyderabad", sector: "industrial", sectorLabel: "Manufacturing", logoPath: "/images/clients/premier.png" },
  { code: "18", name: "SV Network Technologies", department: "Network & Technology Partner", city: "Hyderabad", sector: "industrial", sectorLabel: "IT & Networking", logoPath: "/images/clients/svnetwork.png" }
];

export const CABLES_SEED = [
  {
    slug: "coaxial-cables",
    order: 1,
    category: "coaxial",
    eyebrow: "RF Transmission up to 1.5 GHz • Since 1986",
    title: "Coaxial, Twin-Axial & Tri-Axial Cables",
    description:
      "Since 1986, Techno Cables manufactures precision RF coaxial cables engineered for military and commercial transmission lines up to 1.5 GHz, including Single Screened, Double Screened, High-Temperature PTFE, Armoured GIW, Low-Leakage Tri-Axial EMC (10–20 dB lower leakage), and Foam Dielectric variants.",
    keySpecs: [
      "Impedances: 50 Ohm, 75 Ohm, 93 Ohm, 122 Ohm, 125 Ohm & 150 Ohm",
      "Conductors: Annealed Bare Copper (ABC), Annealed Tinned Copper (ATC), Copper Covered Steel (CCS), Silver Plated Copper (SPC)",
      "High-Temp PTFE variants: RG 142/U, RG 165/U, RG 178/U, RG 179/U, RG 187/U, RG 188/U, RG 316/U, RG 400/U, RG 402/U, RG 405/U",
      "Every supply accompanied by verified factory test report"
    ],
    tableTitle: "Representative Coaxial Specifications (Single, Double & High-Temp PTFE)",
    tableHeaders: ["Type No.", "Conductor / Matl.", "Shield / Jacket Dia (mm)", "Impedance (Ω)", "Cap. (pF/m)", "Attn @ 400 MHz (dB/100m)"],
    tableRows: [
      ["RG 6/U", "1/0.81 ATC", "5.70 ATC / 7.40", "75 ± 3", "66.0", "24.0"],
      ["RG 11/U", "7/0.40 ATC", "8.64 ABC / 10.29", "75 ± 3", "67.25", "17.1"],
      ["RG 58/U", "19/0.18 ATC", "3.81 ATC / 4.95", "50 ± 2", "93.5", "45.9"],
      ["RG 59/U", "1/0.58 CCS", "4.85 ABC / 6.14", "75 ± 3", "65.6", "29.5"],
      ["RG 174/U", "7/0.16 CCS", "2.24 ATC / 2.54", "50 ± 2", "99.7", "65.6"],
      ["RG 213/U", "7/0.75 ABC", "8.64 ABC / 10.29", "50 ± 2", "96.8", "18.0"],
      ["RG 214/U (Double)", "7/0.75 SPC", "9.14 SPC / 10.80", "50 ± 2", "98.4", "18.0"],
      ["RG 223/U (Double)", "1/0.89 SPC", "4.47 SPC / 5.49 max", "50 ± 2", "96.3", "38.4"],
      ["RG 142/U (PTFE)", "1/0.94 SCCS", "4.00 SPC / 4.95", "50 ± 2", "97.0", "25.8"],
      ["RG 316/U (PTFE)", "7/0.17 SCCS", "1.98 SPC / 2.79", "50 ± 2", "95.0", "57.5"]
    ],
    notes: [
      "Tri-Axial EMC Series (TRAC 6, 8, 11, 58, 59): rated -55°C to +80°C, up to 5000 V RMS.",
      "Armoured Coaxials (RG 12/U, RG 12A/U, RG 215/U) feature Galvanized Iron Wire (GIW) armouring.",
      "PE Foam Dielectric versions reduce attenuation up to 35% (recommended for non-humid, above-ground installations)."
    ],
    photoSlot: {
      file: "/images/cables-coaxial.jpg",
      badge: "Photo Slot • Coaxial Range",
      title: "RF Coaxial, Tri-Axial & Armoured Cables",
      hint: "Recommended: 1200 x 900 px coaxial cable cross-sections and reels"
    }
  },
  {
    slug: "control-cables",
    order: 2,
    category: "control",
    eyebrow: "Flexible Control Cords • 3 to 100 Cores",
    title: "Multi-Core Flexible Control Cables",
    description:
      "Multi-strand bare copper flexible control cords (0.5 mm², 0.75 mm², and 1.0 mm²) with PVC insulation, numbered black cores + green-yellow earth core, and grey PVC outer sheath.",
    keySpecs: [
      "Operating Voltage: 500 V max (Test Voltage core:core 2000 V)",
      "Insulation Resistance: 50 MΩ·km | Bending Radius: 5 × overall diameter",
      "Temperature Rating: -30°C to +70°C (stationary) / -5°C to +70°C (mobile)",
      "Available configurations: 3, 4, 5, 7, 8, 10, 12, 14, 16, 18, 20, 21, 24, 25, 26, 30, 32, 34, 36, 40, 42, 50, 61, 80 & 100 cores"
    ],
    tableTitle: "Flexible Control Cord Conductor Grades",
    tableHeaders: ["Conductor Size", "Max Conductor Resistance @ 20°C", "Nominal Insulation", "Core Range", "Overall Dia Range (mm)"],
    tableRows: [
      ["0.50 mm² (0.20 mm strands)", "39.0 Ω / km", "0.5 mm PVC (0.9 mm OD)", "3 to 100 cores", "5.7 mm – 27.0 mm"],
      ["0.75 mm² (0.20 mm strands)", "26.0 Ω / km", "0.5 mm PVC (2.2 mm OD)", "3 to 100 cores", "6.4 mm – 31.2 mm"],
      ["1.00 mm² (0.20 mm strands)", "19.5 Ω / km", "0.5 mm PVC (2.3 mm OD)", "3 to 100 cores", "6.6 mm – 32.4 mm"]
    ],
    notes: [
      "Custom core counts and sheath specifications manufactured on order."
    ],
    photoSlot: {
      file: "/images/cables-control.jpg",
      badge: "Photo Slot • Control Cords",
      title: "Multi-Core Flexible Control Cables",
      hint: "Recommended: 1200 x 900 px numbered multi-core control cables"
    }
  },
  {
    slug: "instrumentation-cables",
    order: 3,
    category: "instrumentation",
    eyebrow: "Process Control & Computer Data • Up to 1 MHz",
    title: "Instrumentation & Data Communication Cables",
    description:
      "Specially engineered for optimal analog and digital signal transmission in Process Control, Power Electronics, and Computer Information Processing—operating up to 20 kHz (extendable to 1 MHz) at 200–400 Kbits/sec.",
    keySpecs: [
      "Low interference, low cross-talk & high EMI immunity even in harsh environments",
      "Insulation options: PVC, Polyethylene (PE), or PTFE for high-temp/direct burial",
      "Shielding: Copper Wire Braid (~85% coverage) or Poly-Al Tape + drain wire (individual pair & overall)",
      "Available armoured (G.I. Wire Armour, up to 24 pairs) or unarmoured (up to 36–61 pairs)"
    ],
    tableTitle: "Instrumentation Cable Variants & Construction",
    tableHeaders: ["Series Type", "Conductor Sizes", "Shielding", "Insulation Resistance", "Max Pairs / Cores"],
    tableRows: [
      ["Multi-Pair Overall Screened", "0.5 / 0.75 / 1.5 / 2.5 mm²", "Poly-Al Tape + 0.5 mm² Drain Wire", "PE: 5000 MΩ·km / PVC: 100 MΩ·km", "24 pairs armoured / 36 unarmoured"],
      ["Multi-Pair Individual & Overall Screened", "0.5 / 0.75 / 1.0 / 1.5 / 2.5 mm²", "Individual Pair + Overall Poly-Al Screen", "PE: 5000 MΩ·km / PVC: 100 MΩ·km", "1 to 24 pairs (+ G.I. Armour option)"],
      ["Single Pair / Single Triple Screened", "0.5 to 2.5 mm²", "Polyester + Poly-Al Tape + Drain Wire", "Test: 2000V core-core / 1000V shield", "1 pair / 1 triple (3-core)"],
      ["Computer Cords (Unshielded / Shielded)", "0.14 / 0.25 / 0.34 / 0.50 mm²", "Unshielded or 85% Tinned Copper Braid", "100 MΩ·km min (250V–300V)", "Up to 61 pairs / 61 cores"]
    ],
    notes: [
      "All combinations of solid/stranded, multi-core/multi-pair, shielded/unshielded, and armoured/unarmoured can be custom-built."
    ],
    photoSlot: {
      file: "/images/cables-instrumentation.jpg",
      badge: "Photo Slot • Instrumentation",
      title: "Shielded Multi-Pair Instrumentation Cables",
      hint: "Recommended: 1200 x 900 px armoured/shielded instrumentation cables"
    }
  },
  {
    slug: "cc-tv-cables-data",
    order: 4,
    category: "cctv-data",
    eyebrow: "Range of Cables • List D, C & B",
    title: "CC TV Cables Data (PTFE, Armoured Multipair & Coaxial)",
    description:
      "Comprehensive CC TV & Speciality cable specifications covering PTFE/Teflon multi-core & shielded cables (List D), GI wire HT & composite co-axial cables, GI-armoured multi-pair/multi-core cables (List C), and 50Ω/75Ω/125Ω/150Ω coaxial, triaxial & Mu-Metal super-screened cables (List B).",
    keySpecs: [
      "List D — PTFE & Teflon Wires: RG 187/U 19-Core, AWG 22/24/28 SPC Braided & Al-Screened (up to 45 pairs)",
      "Speciality Items: 1.6 mm GI Wire HT Cable (PP/HDPE) & Composite Co-Axial 2-Core Cable",
      "List C — Armoured Multi-Pair/Core: 2 Pair, 2 Core, 7 Pair, 19 Core (1.06 sq mm) & 27 Pair GI Strip Armoured",
      "List B — Co-Axial & Triaxial: RG 6/U, RG 11/U, RG 12/U (LCSO/Armoured), RG 58/U, RG 59/U, RG 62/U Vibration, RG 213/U–223/U & Super Screen Mu-Metal Tape"
    ],
    tableTitle: "CC TV Cables Data — Selected Specifications (Lists B, C & D)",
    tableHeaders: ["List / Group", "Item / Cable Type", "Construction / Spec", "Stock Length (m)", "Ref Rate (₹/m)*"],
    tableRows: [
      ["List D (PTFE)", "RG 187/U Teflon 19 Core & AWG 22 9-Core SPC", "PTFE / SPC Shielded / PVC Sheathed", "37 m / 290 m", "₹250 – ₹360"],
      ["List D (PTFE)", "AWG 24 26-Pair & 45-Pair PTFE SPC Shielded", "24/7/32 E PTFE SPC Shielded", "88 m / 43 m", "₹700 – ₹1,500"],
      ["Speciality", "G.I. Wire HT Cable & Composite Co-Axial 2C", "1.6 mm GI/PP/HDPE & Composite 2C", "1,043 m / 1,030 m", "On Request"],
      ["List C (Armoured)", "7 Pair & 27 Pair GI Armoured PVC Sheathed", "7/0.31 mm ATC LDPE Pair Taped Al-Scrnd", "500 m / 509 m", "₹30 – ₹150"],
      ["List C (Armoured)", "19 Core PVC Sheathed GI Strip Armoured", "14/0.31 mm ATC LDPE Overall Al-Scrnd 1.06 sq mm", "500 m", "₹100"],
      ["List B (Coaxial)", "RG 12/U Painted / Foam Armoured / LCSO", "7/0.40 mm ATC GI Armoured / Painted", "202 m / 502 m / 42 m", "₹60 – ₹70"],
      ["List B (Triaxial)", "RG 58/U Triaxial & Multi-Braid (7/0.30 mm ATC)", "Double/Multi-Braid Low-Leakage Triaxial", "95 m / 585 m", "₹80 – ₹90"],
      ["List B (Special)", "Super Screen Cable (Mu-Metal Tape) & RG 223/U 4-Core", "1/0.43 mm ATC Mu-Metal / 4-Core Coax", "162 m / 126 m", "₹300 – ₹600"]
    ],
    notes: [
      "Full List B, C & D specifications sourced from Techno Cables CC TV Cables Data sheet (Ex-Hyderabad stock)."
    ],
    photoSlot: {
      file: "/images/sol-cables.jpg",
      badge: "CC TV Cables Data",
      title: "PTFE, Armoured Multipair & Super-Screen Coaxial",
      hint: "Recommended: 1200 x 900 px coiled PTFE & armoured CCTV cables"
    }
  },
  {
    slug: "coaxial-cctv-cables",
    order: 5,
    category: "coaxial-cctv",
    eyebrow: "Range of Cables • Lists A & E",
    title: "Coaxial / CC TV Cables (75Ω CCTV & Multi-Core Signal)",
    description:
      "Dedicated CCTV surveillance and multi-core/multi-pair signal transmission cables (Lists A & E), engineered for analog/IP CCTV backbones, digital FHPE pairs, FRLS inner-sheathed control, and GI-armoured field runs.",
    keySpecs: [
      "List A — 75Ω CC TV Cables: RG 6/U Foam, RG 11/U, RG 12/U (Painted/Armoured/LCSO), RG 59/U (Single/Double Braid), RG 187/U, RG 216/U, 2.5C-2V, 3C-2W & 5C-2V",
      "List E — Digital FHPE Pairs: 2-Pair, 4-Pair, 5-Pair, 7-Pair, 8-Pair, 10-Pair & 16-Pair Individual/Overall Al-Screened (1/0.40 mm ATC)",
      "List E — Multi-Core Signal & FRLS: 2-Core to 60-Core ATC/ABC PVC, XLPE & FRLS Sheathed (0.44 sq mm to 10 sq mm)",
      "List E — Specialty Cores: 19/0.18 ATC HV Cable, 1.6 mm GI Wire HDPE HT Cable & Silk-Braided Audio/Signal Leads"
    ],
    tableTitle: "Coaxial / CC TV Cables — Key Series (Lists A & E)",
    tableHeaders: ["List", "Item / Conductor Size", "Cores / Pairs & Shielding", "Outer Dia / Length", "Ref Rate (₹/m)*"],
    tableRows: [
      ["List A (CCTV)", "RG 6/U ATC Foam & Al-Scrnd Double Sheathed", "1/1.02 mm CCS / 1/0.81 mm ATC", "6.5–7.3 mm (167 m / 65 m)", "₹30 – ₹50"],
      ["List A (CCTV)", "RG 59/U CCS / BC / Double Braid", "1/0.58 mm CCS/ATC + Al Tape/Braid", "6.1–8.2 mm (up to 608 m)", "₹30 – ₹70"],
      ["List A (CCTV)", "2.5C-2V, 3C-2W & 5C-2V CCTV Cables", "1/0.40, 1/0.50, 1/0.81 mm ABC", "4.0 / 5.5 / 7.3 mm", "₹20 – ₹60"],
      ["List E (FHPE)", "4-Pair, 10-Pair & 16-Pair Digital FHPE", "1/0.40 mm ATC Ind./Overall Al-Scrnd", "2,931 m / 1,000 m / 6,000 m", "₹32 – ₹110"],
      ["List E (FRLS)", "1.5 sq mm 2-Core & 5-Core FRLS Sheathed", "7/0.52 mm ABC & 30/0.25 mm ATC Shielded", "2,520 m / 87 m", "₹25 – ₹50"],
      ["List E (Power/Signal)", "60-Core ATC PVC & 10 sq mm 4-Core ABC", "14/0.20 mm ATC / 19/0.81 mm ABC", "50 m / 10 m", "₹120 – ₹250"]
    ],
    notes: [
      "Available ex-stock in Hyderabad (subject to prior sale, GST extra). Request custom lengths or connectors via Contact Us."
    ],
    photoSlot: {
      file: "/images/cables-coaxial.jpg",
      badge: "Coaxial / CC TV Cables",
      title: "75Ω CCTV Coaxial & Multi-Pair Signal Cables",
      hint: "Recommended: 1200 x 900 px CCTV coaxial and screened multipair cables"
    }
  },
  {
    slug: "cable-assemblies",
    order: 6,
    category: "assemblies",
    eyebrow: "RF & Nuclear Instrumentation Assemblies",
    title: "Connectorized RF & Multi-Core Cable Assemblies",
    description:
      "Techno Cables maintains one of India’s premier RF cable assembly centers—delivering ready-to-use, performance-guaranteed soldered and crimped cable assemblies tested to individual customer specifications.",
    keySpecs: [
      "Miniaturized 50 Ohm coaxial assemblies (RG 174/U, RG 188/U) with Lemo NIM-CAMAC or MINAX series connectors",
      "Designed for Nuclear Instrumentation, Computer Automated Measurement & Control (CAMAC)",
      "Multipair and multi-core industrial cables supplied as fully terminated connectorized harnesses",
      "100% electrical & RF continuity/loss verification prior to dispatch"
    ],
    tableTitle: "Assembly Capabilities",
    tableHeaders: ["Assembly Family", "Base Cable Types", "Connector Interfaces", "Target Applications"],
    tableRows: [
      ["Nuclear & CAMAC RF Assemblies", "RG 174/U, RG 188/U (50 Ω)", "Lemo NIM-CAMAC, MINAX Series", "Nuclear instrumentation & automated measurement"],
      ["RF Transmission Jumpers", "RG 58/U, RG 213/U, RG 214/U, RG 223/U", "BNC, N-Type, SMA, UHF (Solder/Crimp)", "Defence, telecom & test labs"],
      ["Multi-Pair / Multi-Core Harnesses", "Shielded Instrumentation & Control Cords", "Multi-pin industrial circular / D-sub", "Process control & security panels"]
    ],
    notes: [
      "Complete responsibility taken from custom cable design through connector termination and lab certification."
    ],
    photoSlot: {
      file: "/images/cables-assemblies.jpg",
      badge: "Photo Slot • RF Assemblies",
      title: "NIM-CAMAC / Lemo & RF Cable Assemblies",
      hint: "Recommended: 1200 x 900 px connectorized RF assemblies"
    }
  },
  {
    slug: "ex-stock-specialty",
    order: 7,
    category: "ex-stock",
    eyebrow: "Ready Stock Ex-Hyderabad • Min Order ₹5,000",
    title: "Speciality Cables Available Ex-Stock",
    description:
      "Immediate dispatch availability (subject to prior sale) from our Hyderabad facility across 5 core ex-stock specialty cable categories: CCTV & 75 Ohm Co-Axials, Non-75 Ohm Co-Axials, Armoured Multi-Pair/Multi-Core, PTFE Wires & Cables, and Multi-Core Cables.",
    keySpecs: [
      "List A: CCTV & 75 Ohm Co-Axial Cables (RG 6/U, RG 11/U, RG 12/U Painted/Armoured, RG 59/U, RG 187/U, RG 216/U, 2.5C-2V, 3C-2W, 5D-2V)",
      "List B: Co-Axial Other Than 75 Ohm (RG 58/U, Triaxial, RG 62/U Vibration, RG 63/U, PK-150, RG 213/U, RG 214/U, RG 217/U, RG 223/U 4-Core)",
      "List C: Armoured Multi-Pair / Multi-Core (2 Pair, 2 Core, 7 Pair, 19 Core, 27 Pair GI Armoured)",
      "List D: PTFE Wires & Cables (RG 187/U 19-Core, AWG 22/24/28/14 SPC Shielded multi-core/multi-pair)"
    ],
    tableTitle: "Selected Ex-Stock Specialty Inventory (Ex-Hyderabad)",
    tableHeaders: ["Category", "Item Description", "Spec / Conductor", "Stock Length (m)", "Ref Rate (₹/m)*"],
    tableRows: [
      ["List A (CCTV/75Ω)", "RG 6/U Co-axial Cable (Standard / GI Armoured)", "1/0.81–1.02 mm ATC/CCS", "5,000 m / 3,500 m", "₹20 – ₹50"],
      ["List A (CCTV/75Ω)", "RG 11/U & RG 12/U Foam Armoured", "7/0.40 mm ATC (16 mm OD)", "730 m / 502 m", "₹50 – ₹90"],
      ["List A (CCTV/75Ω)", "5D-2V CCTV Cable & RG 59/U Double Braid", "1/1.40 mm / 1/0.58 mm CCS", "771 m / 158 m", "₹60 – ₹80"],
      ["List B (Non-75Ω)", "RG 58/U Co-Axial & Triaxial Cable", "50 Ohm Coaxial / Triaxial", "4,500 m / 95 m", "₹22 – ₹80"],
      ["List B (Non-75Ω)", "RG 214/U & RG 217/U Co-Axial Cable", "Silver Plated / Heavy Duty 50Ω", "530 m / 1,635 m", "₹100 – ₹300"],
      ["List C (Armoured)", "7 Pair & 27 Pair GI Armoured PVC Sheathed", "7/0.31 mm ATC LDPE Al-Screened", "500 m / 509 m", "₹40 – ₹150"],
      ["List D (PTFE)", "RG 187/U 19-Core & AWG 24 45-Pair SPC Shielded", "High-Temp PTFE / SPC Braid", "37 m / 43 m", "₹1,200 – ₹1,500"]
    ],
    notes: [
      "*Reference rates from Techno Cables ex-stock price list (Ex-Hyderabad, GST extra, minimum purchase value ₹5,000, subject to prior sale). Request a current quote via Contact Us."
    ],
    photoSlot: {
      file: "/images/cables-exstock.jpg",
      badge: "Photo Slot • Ex-Stock Warehouse",
      title: "Ex-Stock Specialty Cable Reels & Inventory",
      hint: "Recommended: 1200 x 900 px cable warehouse reels ready for dispatch"
    }
  }
];

export const TECHNO_CABLES_META = {
  approvals: [
    { name: "LSCO (Defence)", detail: "Approved supplier for Defence & Military cable requirements" },
    { name: "C-DOT", detail: "Centre for Development of Telematics approved" },
    { name: "TEC (DOT)", detail: "Telecommunication Engineering Centre, Dept. of Telecommunications" },
    { name: "CACT (DOT)", detail: "Component Approval Centre for Telecommunication, DOT" }
  ],
  testLab: [
    {
      group: "A. Conductor Tests",
      items: ["Elongation & Tensile Strength (Tensile Tester)", "Conductor Resistance (Digital LCRTZ Meter)", "Dimensional Test (Micrometer)"]
    },
    {
      group: "B. Insulation & Sheath Material",
      items: [
        "Thickness Test (Traveling Microscope)",
        "Tensile Strength & Elongation Before/After Ageing",
        "Insulation Resistance (Insulation Tester)",
        "Heat Shock, Shrinkage & Loss of Mass (Ageing Oven / Humidity Chamber up to 300°C)",
        "Hot Deformation & Thermal Stability Apparatus",
        "DC High Voltage in Water & AC High Voltage at Room Temp"
      ]
    },
    {
      group: "C. Environmental & FRLS Tests",
      items: [
        "Cold Bend / Cold Impact Test (-65°C to +50°C High/Low Temp Chamber)",
        "Swedish Chimney Flammability Test",
        "Halogen Acid Gas Emission Test Apparatus",
        "Smoke Density Rating & Temperature/Oxygen Index"
      ]
    },
    {
      group: "D. Electrical & RF Electronics",
      items: [
        "Tektronix TDR Cable Tester (Velocity of Propagation, Impedance, Faults)",
        "Network Analyzer (Structural Return Loss) & Corona Tester",
        "High Voltage Negative Impulse Breakdown (8 kV Pulse Generator)",
        "Selective Level Meter / Generator (Cross-talk & Attenuation up to 600 KHz)",
        "Surface Transfer Impedance, Oscilloscope & Charge Amplifier Noise Test"
      ]
    }
  ],
  offices: [
    {
      title: "Head Office (Secunderabad)",
      address: "9-1-164, 4th Floor, Amsri Plaza, S.D. Road, Secunderabad - 500 003, India",
      phone: "+91-40-27701282, +91-40-27701047",
      fax: "+91-40-27703262",
      emails: ["nshankar@technocables.com", "genl@technocables.com"]
    },
    {
      title: "Bangalore Branch",
      address: "910/911 B Wing, Mittal Towers, 9th Floor, M.G. Road, Bangalore - 560 001",
      phone: "+91-80-25588202",
      fax: "+91-80-25597445",
      emails: ["genl@technocables.com"]
    },
    {
      title: "Visakhapatnam Branch",
      address: "2nd Floor, Satya Sreedevi Enclave, 49-19-24/19, Dwarakanagar 3rd Lane, Opp. Anupama Surgical & Children Hospital, Visakhapatnam - 530 016",
      phone: "0891-257166",
      fax: "",
      emails: ["vizag@technocables.com"]
    }
  ],
  technicalData: TECHNICAL_DATA
};

export async function ensureSeeded() {
  if ((await Solution.countDocuments()) === 0) {
    await Solution.insertMany(SOLUTIONS_SEED);
    console.log(`[Seed] Inserted ${SOLUTIONS_SEED.length} Solutions`);
  }
  if ((await Client.countDocuments()) === 0) {
    await Client.insertMany(CLIENTS_SEED);
    console.log(`[Seed] Inserted ${CLIENTS_SEED.length} Clients`);
  }
  if (CABLES_SEED.length > 0 && (await CableProduct.countDocuments()) < CABLES_SEED.length) {
    await CableProduct.bulkWrite(
      CABLES_SEED.map((item) => ({
        updateOne: {
          filter: { slug: item.slug },
          update: { $set: item },
          upsert: true
        }
      }))
    );
    console.log(`[Seed] Synced ${CABLES_SEED.length} Cable Products`);
  }
  if ((await User.countDocuments({ role: "admin" })) === 0) {
    const adminEmail = (process.env.ADMIN_EMAIL || "admin@technoindia.com").trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || "TechnoAdmin@2026";
    const adminName = (process.env.ADMIN_NAME || "Techno Administrator").trim();
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await User.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: "admin"
    });
    console.log(`[Seed] Created initial admin user (${adminEmail})`);
  }
}
