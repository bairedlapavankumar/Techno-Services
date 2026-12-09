// Complete Technical Data extracted from https://www.technocables.com/tech-spec.PDF (Sheets H1 - H8)

export const TECHNICAL_DATA = {
  // H1 — Conductors for Signal Transmission & Measurement
  conductorsOverview: {
    title: "Conductors for Signal Transmission and Measurement (H1)",
    subtitle: "Summary of characteristics of the most usual conductor materials.",
    headers: [
      "Conductor",
      "Continuous Operating Temp (up to)",
      "Electrical Conductivity",
      "Soldering Characteristics",
      "Corrosion Resistance",
      "Bending Capacity"
    ],
    rows: [
      ["Plain Copper", "+130°C (+270°F)", "Very Good", "Good", "Good", "Very Good"],
      ["Tinned Copper", "+180°C (+360°F)", "Very Good", "Very Good", "Very Good", "Good"],
      ["Silver Coated", "+205°C (+400°F)", "Very Good", "Very Good", "Sufficient", "Good"],
      ["Nickel Plated Copper", "+260°C (+500°F)", "Good", "Adequate", "Very Good", "Sufficient"],
      ["Nickel", "+500°C (+930°F)", "Sufficient", "Soldering Not Possible", "Very Good", "Sufficient"]
    ]
  },

  // H1 — Insulation Material Properties Summary
  insulationSummary: {
    title: "Insulation Material Properties — General Comparison (H1)",
    headers: [
      "Property",
      "Polyvinylchloride (PVC) / LDPE / HDPE",
      "Polyethylene (LDPE / XLPE)",
      "Cross-linked Polyethylene (XLPE)"
    ],
    rows: [
      ["Dielectric Characteristics", "Good", "Very Good", "Very Good"],
      ["Dielectric Constant (εr)", "4.4 – 8", "2.3", "2.3"],
      ["Thermal Performance", "Softening at high temp; becomes brittle at low temp", "Softening at high temp; low temp resistant", "Good form stability at low temp; heat resistant"],
      ["Flammability", "Self-extinguishing", "Inflammable", "Inflammable"],
      ["Specific Volume Resistivity @ 20°C (Ω·cm)", "10¹⁴ – 10¹⁵", "> 10¹⁶", "> 10¹⁶"],
      ["Specific Volume Resistivity @ 25°C (Ω·cm)", "5×10¹³ – 5×10¹⁴", "> 10¹⁶", "> 10¹⁶"],
      ["Specific Volume Resistivity @ 70°C (Ω·cm)", "10¹¹ – 10¹²", "> 10¹⁶", "> 10¹⁶"]
    ],
    note: "The specific volume resistivity is the resistance in Ohm per 1 cm cube. From the specific volume resistivity and the geometry of the insulated conductor, the insulation resistance can be assessed."
  },

  // H2 — Copper Conductors AWG Table (IEC 334, all 68 entries)
  awgCopperTable: {
    title: "Copper Conductors — AWG (American Wire Gauge) & IEC 334 (H2)",
    note: "These values increase by stranding the conductors to form the cable core.",
    headers: [
      "Cross-Section (mm²)",
      "AWG",
      "No. of Wires",
      "Single Wire Dia (mm)",
      "Conductor Dia (mm)",
      "Elect. Resistance @ 20°C (Ω/km)"
    ],
    rows: [
      ["0.033", "32", "1", "0.203", "0.203", "559"],
      ["0.034", "32", "7", "0.079", "0.237", "559"],
      ["0.051", "30", "1", "0.254", "0.254", "357"],
      ["0.057", "30", "7", "0.102", "0.306", "326"],
      ["0.080", "—", "10", "0.10", "0.400", "244"],
      ["0.081", "28", "1", "0.320", "0.320", "221"],
      ["0.089", "28", "7", "0.127", "0.381", "210"],
      ["0.128", "26", "1", "0.404", "0.404", "139"],
      ["0.140", "—", "18", "0.100", "0.500", "136"],
      ["0.141", "26", "7", "0.160", "0.480", "132"],
      ["0.155", "26", "19", "0.102", "0.510", "120"],
      ["0.205", "24", "1", "0.511", "0.511", "86.6"],
      ["0.227", "24", "7", "0.203", "0.609", "82.3"],
      ["0.241", "24", "19", "0.127", "0.635", "77.5"],
      ["0.250", "—", "14", "0.150", "0.660", "75.4"],
      ["0.325", "22", "1", "0.643", "0.643", "54.7"],
      ["0.340", "—", "7", "0.250", "0.750", "54.3"],
      ["0.355", "22", "7", "0.254", "0.762", "52.6"],
      ["0.382", "22", "19", "0.160", "0.800", "48.8"],
      ["0.500", "—", "1", "0.800", "0.800", "35.3"],
      ["0.500", "—", "7", "0.310", "0.930", "35.3"],
      ["0.500", "—", "16", "0.200", "0.940", "37.1"],
      ["0.519", "20", "1", "0.813", "0.813", "34.2"],
      ["0.563", "20", "7", "0.320", "0.960", "32.5"],
      ["0.616", "20", "19", "0.203", "1.015", "30.3"],
      ["0.750", "—", "7", "0.370", "1.110", "24.3"],
      ["0.750", "—", "24", "0.200", "1.200", "24.7"],
      ["0.785", "—", "1", "1.000", "1.000", "22.6"],
      ["0.824", "18", "1", "1.024", "1.024", "21.6"],
      ["0.897", "18", "7", "0.404", "1.212", "20.4"],
      ["0.963", "18", "19", "0.254", "1.270", "19.4"],
      ["1.00", "—", "1", "1.130", "1.130", "17.7"],
      ["1.00", "—", "7", "0.430", "1.290", "18.0"],
      ["1.30", "16", "1", "1.290", "1.290", "13.6"],
      ["1.43", "16", "7", "0.510", "1.530", "12.8"],
      ["1.22", "16", "19", "0.287", "1.435", "15.2"],
      ["1.50", "—", "1", "1.380", "1.380", "11.9"],
      ["1.50", "—", "7", "0.530", "1.590", "11.8"],
      ["1.50", "—", "48", "0.200", "1.680", "12.4"],
      ["1.93", "14", "19", "0.361", "1.805", "9.40"],
      ["2.08", "14", "1", "1.628", "1.628", "8.53"],
      ["2.50", "—", "1", "1.790", "1.790", "7.06"],
      ["2.50", "—", "7", "0.670", "2.010", "7.41"],
      ["2.50", "—", "50", "0.250", "2.100", "7.60"],
      ["3.08", "12", "19", "0.455", "2.275", "5.92"],
      ["3.30", "12", "1", "2.052", "2.052", "5.37"],
      ["4.00", "—", "1", "2.260", "2.260", "4.43"],
      ["4.00", "—", "56", "0.300", "2.700", "4.71"],
      ["4.74", "10", "37", "0.404", "2.828", "3.86"],
      ["5.00", "10", "49", "0.361", "2.946", "3.65"],
      ["5.26", "10", "1", "2.588", "2.588", "3.38"],
      ["6.00", "—", "1", "2.760", "2.760", "2.97"],
      ["6.00", "—", "84", "0.300", "3.210", "3.14"],
      ["8.36", "8", "1", "3.264", "3.264", "2.12"],
      ["8.57", "8", "133", "0.287", "3.820", "2.17"],
      ["10.00", "—", "1", "3.570", "3.570", "1.77"],
      ["10.00", "—", "80", "0.400", "4.164", "1.82"],
      ["13.30", "6", "1", "4.110", "4.110", "1.33"],
      ["13.55", "6", "133", "0.361", "4.805", "1.34"],
      ["16.00", "—", "1", "4.520", "4.520", "1.11"],
      ["16.00", "—", "128", "0.400", "5.800", "1.14"],
      ["21.59", "4", "133", "0.455", "6.856", "0.84"],
      ["21.00", "—", "200", "0.400", "7.700", "0.72"],
      ["36.69", "2", "665", "0.254", "8.700", "0.55"],
      ["35.00", "—", "280", "0.400", "8.800", "0.52"],
      ["41.39", "1", "817", "0.254", "9.500", "0.45"],
      ["50.00", "—", "400", "0.400", "10.400", "0.36"],
      ["52.95", "0", "1045", "0.254", "10.900", "0.35"]
    ]
  },

  // H3 — Conductor Resistance for Fine Wire Conductors (VDE 0295 / IEC 228)
  fineWireResistance: {
    title: "Conductor Resistance for Fine Wire Conductors — VDE 0295 / IEC 228 (H3)",
    subtitle: "Maximum conductor resistance at 20°C for 1 km in Ω (max value).",
    headers: [
      "Nominal Cross-Section (mm²)",
      "Tinned Copper (Class 1+2)",
      "Tinned Copper (Class 5+6)",
      "Bare Copper (Class 1+2)",
      "Bare Copper (Class 5+6)"
    ],
    rows: [
      ["0.08", "—", "~250", "—", "~243"],
      ["0.14", "—", "~142", "—", "~138"],
      ["0.25", "—", "~82", "—", "~79"],
      ["0.34", "—", "~59", "—", "~57"],
      ["0.5", "36.7", "40.1", "36.0", "39.0"],
      ["0.75", "24.6", "26.7", "24.5", "26.0"],
      ["1", "18.2", "20.0", "18.1", "19.5"],
      ["1.5", "12.2", "13.7", "12.1", "13.3"],
      ["2.5", "7.56", "8.21", "7.41", "13.3"],
      ["4", "4.70", "5.09", "4.61", "4.95"],
      ["6", "3.11", "3.39", "3.08", "3.30"],
      ["10", "1.84", "1.95", "1.83", "1.91"],
      ["16", "1.16", "1.24", "1.15", "1.21"],
      ["25", "0.734", "0.795", "0.727", "0.780"],
      ["35", "0.529", "0.565", "0.524", "0.554"],
      ["50", "0.391", "0.393", "0.387", "0.386"],
      ["70", "0.270", "0.277", "0.268", "0.272"],
      ["95", "0.195", "0.210", "0.193", "0.206"],
      ["120", "0.154", "0.164", "0.153", "0.161"],
      ["150", "0.126", "0.132", "0.124", "0.129"],
      ["185", "0.100", "0.108", "0.0991", "0.106"]
    ]
  },

  // H3 — Power Rating up to 30°C Ambient (VDE 0100 Section 430 & 523)
  powerRating: {
    title: "Permitted Power Rating up to 30°C Ambient — VDE 0100 Sec. 430 & 523 (H3)",
    headers: [
      "Nominal Cross-Section (mm²)",
      "Group 1 Max Load (A)",
      "Group 1 Fuse (A)",
      "Group 2 Max Load (A)",
      "Group 2 Fuse (A)",
      "Group 3 Max Load (A)",
      "Group 3 Fuse (A)"
    ],
    rows: [
      ["0.08", "0.8", "—", "1", "—", "1.5", "—"],
      ["0.14", "1.5", "—", "2", "—", "3", "—"],
      ["0.25", "3.0", "—", "4", "—", "5", "—"],
      ["0.34", "4.6", "—", "6", "—", "8", "—"],
      ["0.50", "7.0", "—", "9", "—", "12", "—"],
      ["0.75", "9", "—", "12", "6", "15", "10"],
      ["1", "11", "6", "15", "10", "19", "10"],
      ["1.50", "15", "10", "18", "16", "24", "20"],
      ["2.50", "20", "16", "26", "20", "32", "25"],
      ["4", "25", "20", "34", "25", "42", "35"],
      ["6", "33", "25", "44", "35", "54", "50"],
      ["10", "45", "35", "61", "50", "73", "63"],
      ["16", "61", "50", "82", "63", "98", "80"],
      ["25", "83", "63", "108", "80", "129", "100"],
      ["35", "103", "80", "135", "100", "158", "125"],
      ["50", "132", "100", "168", "125", "198", "160"],
      ["70", "165", "125", "207", "160", "245", "200"],
      ["95", "197", "160", "250", "200", "292", "250"],
      ["120", "235", "200", "292", "250", "344", "315"],
      ["150", "—", "—", "335", "250", "391", "315"],
      ["185", "—", "—", "382", "315", "448", "400"]
    ],
    groupsNote: [
      "Group 1: One or several single-core cables laid in conduit (e.g. H 05 V-U or H 07 V-U).",
      "Group 2: Multi-core cables (sheathed cables, conduit wires, lead-sheathed cables, mobile cables).",
      "Group 3: Single-core open-air laid cables spaced at least one cable diameter apart, and single-core wiring in switchgear and distributors."
    ]
  },

  // H3 — Temperature Derating Tables
  deratingStandard: {
    title: "VDE 0100 Section 523 Table 3 — Permitted Rating at 30°C to 55°C Ambient (H3)",
    headers: ["Ambient Temperature (°C)", "Rubber Insulated (max 60°C) %", "Synthetic Insulation (max 70°C) %"],
    rows: [
      ["Above 30 to 35", "91%", "94%"],
      ["Above 35 to 40", "82%", "87%"],
      ["Above 40 to 45", "71%", "79%"],
      ["Above 45 to 50", "58%", "71%"],
      ["Above 50 to 55", "41%", "61%"]
    ]
  },

  deratingHeatResistant: {
    title: "VDE 0100 Section 523 Table 4 — Heat-Resistant Cable Rating Above 55°C (H3)",
    headers: ["Ambient Temp (max 100°C threshold)", "Ambient Temp (max 180°C threshold)", "Continuous Loading (% of nominal)"],
    rows: [
      ["Above 55 to 65°C", "Above 55 to 145°C", "100%"],
      ["Above 65 to 70°C", "Above 145 to 150°C", "92%"],
      ["Above 70 to 75°C", "Above 150 to 155°C", "85%"],
      ["Above 75 to 80°C", "Above 155 to 160°C", "75%"],
      ["Above 80 to 85°C", "Above 160 to 165°C", "65%"],
      ["Above 85 to 90°C", "Above 165 to 170°C", "53%"],
      ["Above 90 to 95°C", "Above 170 to 175°C", "38%"]
    ]
  },

  // H3 — Basic Electrical Formulae & AC Terminology
  formulae: [
    {
      name: "DC (Ohmic) Resistance",
      equation: "R = C · (l / A)  [Ω]",
      detail: "C = specific resistance (Ω·mm²/m), l = cable length (m), A = cross-section (mm²). Conductance χ = 1/C: Copper = 58.0 m/(Ω·mm²), Aluminium = 34.5 m/(Ω·mm²)."
    },
    {
      name: "Capacitive Reactance (Xc)",
      equation: "Xc = 10⁶ / (2πf · C) = 10⁶ / (314 · C)  at 50 Hz",
      detail: "C = capacitance in microfarads (μF)."
    },
    {
      name: "Inductive Reactance (XL)",
      equation: "XL = 2πf · L · 10⁻³ = 314 · L · 10⁻³  at 50 Hz",
      detail: "L = inductance in millihenries (mH)."
    },
    {
      name: "Impedance (Z)",
      equation: "Z = √(R² + (XL − Xc)²)",
      detail: "Series R, L, and C AC impedance. Series: R = R₁+R₂+…, L = L₁+L₂+…, 1/C = 1/C₁+1/C₂+…; Parallel: 1/R = 1/R₁+1/R₂+…, 1/L = 1/L₁+1/L₂+…, C = C₁+C₂+…"
    }
  ],

  acTerminology: [
    ["Resistance", "Active resistance"],
    ["Reactance", "Reactive resistance"],
    ["Condensance", "Capacitive reactive resistance"],
    ["Inductance", "Inductive reactive resistance"],
    ["Impedance", "Rated complex resistance"],
    ["Conductor / Conductance", "Active conductivity"],
    ["Susceptance", "Inductive reactive conductivity"],
    ["Capacitance", "Capacitive reactive conductivity"],
    ["Admittance", "Apparent complex conductivity"]
  ],

  // H4 — Special Cable Construction & Special Conductor Materials
  specialConstruction: [
    {
      title: "Cables with Braids (Metallic to Textile)",
      text: "Developed for machine tool and precision engineering using braids tailored to mechanical stress, flexibility, and environmental demands."
    },
    {
      title: "Copper Wire Braids",
      text: "For highest demands on flexibility and electrical protection against external EMI, short-circuit/earth-leakage protection, and inter-cable screening."
    },
    {
      title: "Steel Wire Braids",
      text: "Provides strong mechanical protection with high flexibility, short-circuit/earth-leakage protection, and axial stress relief."
    },
    {
      title: "Glass-Fibre & Asbestos Braids",
      text: "Thermal protection against contact with hot surfaces, acting as a protective substitute sheath on high-temperature cables."
    },
    {
      title: "Wire or Flat Wire Armouring (Steel Wire)",
      text: "Highest grade mechanical protection under transverse crush stress and as a longitudinal stress-relief element during laying or permanent installation."
    },
    {
      title: "Woven Copper Wire Braid",
      text: "Concentric earth-protective/neutral conductors and EMI screens surrounding individual cores or the whole cable; available from stock or custom-braided to order."
    },
    {
      title: "Special Conductor Materials",
      text: "Plain electrolytic copper (+150°C stranded / +180°C solid); Tinned copper (reduces oxidation up to +200°C); Silver-plated copper (~0.002 mm plate, up to +260°C); Nickel-plated (~0.114 mm layer for extreme temperatures). Multi-wire fine/super-fine stranding used for flexing and vibration."
    }
  ],

  // H5 & H6 — Insulation & Sheath Polymer Guide
  polymerGuide: [
    {
      name: "Polyurethane (PUR)",
      tempRange: "High Elasticity • Wear Resistant",
      summary: "Thermoplastic PUR elastomer without plasticizer migration. Extremely high elasticity, minimal abrasion loss, high tear strength and recovery, resistant to mineral fats, oils, most solvents, microbial/hydrolytic corrosion, and high flame resistance."
    },
    {
      name: "Polychloroprene-Rubber (Neoprene)",
      tempRange: "−30°C (to −35°C) to +70°C",
      summary: "Vulcanized synthetic elastomer with flexible abrasion and weather resistance for heavy-duty cable sheaths. Self-extinguishing flame resistance; suited as insulation for low voltages."
    },
    {
      name: "PVC Insulating Compounds",
      tempRange: "Up to +100°C (Special Grades)",
      summary: "Plasticized for tailored flexibility down to low temperatures; special stabilizers enable operation just over +100°C (disintegrates above +150°C). Oil-resistant and flame-extinguishing grades widely used for low/medium-voltage, low-frequency cables."
    },
    {
      name: "Polyethylene Insulation (LDPE / HDPE)",
      tempRange: "−50°C to +70°C",
      summary: "HDPE offers low specific weight for outer sheathing; LDPE provides durability for conductor insulation. Outstanding high-frequency electrical properties and food/drinking-water contact safe (not recommended for interior sheathing)."
    },
    {
      name: "Silicon Rubber",
      tempRange: "−60°C to +180°C (Peak +220°C)",
      summary: "Incombustible in flame—forms an insulating SiO₂ (silicon dioxide) shield—and delivers superior electrical properties for high-voltage ignition cables and extreme temperature zones."
    },
    {
      name: "FEP (Fluorinated Ethylene Propylene)",
      tempRange: "−190°C to +205°C",
      summary: "Thermoplastic fluoropolymer (melts only above +280°C). Impact, abrasion, and chemically resistant; non-inflammable, emits zero corrosive gases in fire, and maintains excellent RF/high-frequency properties."
    },
    {
      name: "PTFE (Polytetrafluoroethylene)",
      tempRange: "−190°C to +260°C",
      summary: "Greatest operating temperature range of all synthetics. Incombustible, exceptionally light, weather/impact/abrasion resistant—ideal for extreme industrial, defence, and aerospace environments (UL / MIL regulations available)."
    }
  ],
  customConstructionNote:
    "Special cable variations range from cables without a protective conductor, single-colour number-coded cores in all basic colours, and coil cords with PVC or neoprene sheathing to cables with additional polyurethane outer sheaths, combined sheathing qualities, special screening braids, and constructions built to foreign regulations (UL or MIL specifications).",

  // H7 — Properties of Insulation Materials (Electrical & Radiation)
  insulationElectrical: {
    title: "Properties of Insulation Materials — Electrical & Radiation (H7)",
    headers: [
      "Material",
      "Abv.",
      "Dielectric Index @ 800 Hz",
      "Specific Resistance (Ω·cm)",
      "Loss Factor (10⁻³)",
      "Breakdown Voltage (kV/mm)",
      "Radiation Resistance cJ/kg (rad)"
    ],
    rows: [
      ["Polyvinylchloride", "PVC", "4.0", "10¹³", "100", "10", "8×10⁷"],
      ["Polyvinylchloride (heat resistant)", "HR PVC", "3.5", "10¹³", "100", "20", "1×10⁸"],
      ["Polyethylene LD", "LDPE", "2.29", "10¹⁷", "0.2", "75", "1×10⁷"],
      ["Polyethylene HD", "HDPE", "2.32", "10¹⁷", "0.3", "100", "7×10⁶"],
      ["Polystyrene", "PS", "2.5", "10¹⁶", "0.2", "30", "5×10⁸"],
      ["Polyamide", "PA", "4.0", "10¹⁴", "30", "25", "1×10⁷"],
      ["Polytetrafluoroethylene", "PTFE", "2.1", "10¹⁸", "0.3", "25", "1×10⁵"],
      ["Fluorine-Ethylene-Propylene", "FEP", "2.6", "10¹⁶", "0.3", "20", "3×10⁵"],
      ["Ethylenetetrafluoroethylene", "ETFE", "2.6", "10¹⁶", "0.6", "30", "1×10⁷"],
      ["Polypropylene", "PP", "2.3", "10¹⁷", "0.2", "20", "5×10⁵"],
      ["Polyurethane", "PUR", "6", "10¹²", "30", "30", "1×10⁷"],
      ["Polyethylene-Terephthalate", "PETP", "3.3", "10¹⁶", "10", "20", "8×10⁷"],
      ["Natural Rubber", "NR", "4", "10¹²", "20", "20", "2×10⁷"],
      ["Styrene-Butadiene", "SBR", "4", "10¹²", "20", "20", "2×10⁷"],
      ["Silicon Rubber", "SIR", "3.2", "10¹⁵", "10", "20", "1×10⁷"],
      ["Ethylene Propylene Rubber", "EPR", "3.5", "10¹⁴", "10", "20", "1×10⁸"],
      ["Ethylene-Vinyl-Acetate", "EVA", "5", "10¹²", "30", "30", "1×10⁷"],
      ["Polychloroprene", "CR", "8", "10¹⁰", "50", "20", "2×10⁷"],
      ["Cross-linked Polyethylene", "VPE", "2.4", "10¹⁶", "0.5", "50", "1×10⁷"]
    ]
  },

  // H8 — Properties of Insulation Materials (Mechanical, Environmental & Flammability)
  insulationMechanical: {
    title: "Properties of Insulation Materials — Mechanical & Flammability (H8)",
    headers: [
      "Material",
      "Density (g/cm³)",
      "Flexibility",
      "Tensile Strength (N/mm²)",
      "Breaking Elongation (%)",
      "Water Absorption (‰)",
      "Weather Vapour Permeability",
      "Weather Resistance",
      "Flammability"
    ],
    rows: [
      ["Polyvinylchloride", "1.35", "GOOD", "15", "250", "1", "AVG.", "GOOD", "s.v."],
      ["Polyvinylchloride (heat resistant)", "1.35", "GOOD", "18", "200", "1", "AVG.", "GOOD", "s.v."],
      ["Polyethylene LD", "0.9", "AVG.", "10", "400", "0.03", "LOW", "GOOD", "e."],
      ["Polyethylene HD", "0.9", "LOW", "20", "500", "0.03", "LOW", "GOOD", "e."],
      ["Polystyrene", "1.06", "AVG.", "55", "3", "1", "LOW", "GOOD", "e."],
      ["Polyamide", "1.1", "AVG.", "50", "200", "5", "AVG.", "GOOD", "s.v."],
      ["Polytetrafluoroethylene (PTFE)", "2.17", "LOW", "40", "350", "0.1", "V.LOW", "V.GOOD", "n.e."],
      ["Fluorine-Ethylene-Propylene (FEP)", "2.15", "AVG.", "20", "250", "0.1", "V.LOW", "V.GOOD", "n.e."],
      ["Ethylenetetrafluoroethylene (ETFE)", "1.70", "AVG.", "45", "200", "1", "V.LOW", "V.GOOD", "n.e."],
      ["Polypropylene", "0.91", "AVG.", "30", "500", "0.1", "LOW", "GOOD", "e."],
      ["Polyurethane", "1.20", "GOOD", "30", "400", "5", "V.LOW", "V.GOOD", "s.v."],
      ["Polyethylene-Terephthalate", "1.40", "V.GOOD", "100", "50", "3", "LOW", "GOOD", "n.e."],
      ["Natural Rubber", "1.6", "V.GOOD", "10", "350", "0.1", "LOW", "GOOD", "e."],
      ["Styrene-Butadiene Rubber", "1.6", "V.GOOD", "5", "250", "0.1", "LOW", "GOOD", "e."],
      ["Silicon Rubber", "1.25", "V.GOOD", "5", "200", "5", "V.LOW", "GOOD", "s.e."],
      ["Ethylene-Propylene Rubber", "1.45", "V.GOOD", "5", "200", "0.2", "LOW", "GOOD", "e."],
      ["Ethylene-Vinyl-Acetate", "1.40", "V.GOOD", "6", "300", "0.1", "AVG.", "GOOD", "e."],
      ["Polychloroprene", "1.55", "GOOD", "15", "300", "10", "AVG.", "GOOD", "s.v."],
      ["Cross-linked Polyethylene", "0.92", "AVG.", "22", "300", "0.33", "LOW", "GOOD", "e."]
    ],
    keyNote: "Flammability Key: n.e. = Non-flammable  |  s.e. = Flame-retardant  |  s.v. = Self-extinguishing  |  e. = Flammable"
  }
};
