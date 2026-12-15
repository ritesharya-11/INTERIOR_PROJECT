const DEFAULT_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Spatial Audit',
    description: 'Site measurement, structural/MEP feasibility check, operational workflow mapping, and functional brief alignment.',
  },
  {
    step: '02',
    title: 'Concept, Layout & 3D Visualization',
    description: 'Ergonomic space planning, photorealistic 3D views, lighting simulation, and transparent item-wise BOQ sign-off.',
  },
  {
    step: '03',
    title: 'Material Curation & Engineering',
    description: 'Hands-on material sampling, acoustic/MEP working drawings, factory millwork fabrication, and vendor scheduling.',
  },
  {
    step: '04',
    title: 'Turnkey Execution & Handover',
    description: 'Dedicated site engineering supervision, quality inspection checklists, deep commissioning, and warranty handover.',
  },
];

const makeSubcategory = ({
  title,
  slug,
  categoryId,
  shortDescription,
  description,
  mainImage,
  gallery = [],
  beforeImage,
  beforeAfterTitle,
  beforeAfterDescription,
  features = [],
  specifications = [],
  materials = [],
  relatedProjects = [],
  timeline = '6 – 10 Weeks',
  priceIndicator = 'Turnkey Design & Build',
  order = 0,
  isFeatured = false,
  processSteps,
}) => ({
  title,
  slug,
  category: categoryId,
  shortDescription,
  description,
  mainImage,
  imageGallery: gallery,
  features,
  specifications,
  materials,
  designProcess: processSteps || DEFAULT_PROCESS,
  beforeAfter: [
    {
      title: beforeAfterTitle || `${title} Transformation`,
      description:
        beforeAfterDescription ||
        'From raw architectural shell and bare services to a calibrated, finished luxury environment.',
      beforeImage,
      afterImage: mainImage,
    },
  ],
  relatedProjects,
  priceIndicator,
  timeline,
  order,
  isFeatured,
  isPublished: true,
  seo: {
    metaTitle: `${title} | Prikshita Interiors`,
    metaDescription: shortDescription,
  },
});

export function buildSubcategoriesSeed({ categoryMap, projectMap, MEDIA }) {
  const corpId = categoryMap['commercial-interior']._id;
  const indId = categoryMap['industrial-interior']._id;
  const resId = categoryMap['home-interior']._id;
  const renovationId = categoryMap['renovation']?._id;

  const corpProj = projectMap['vanguard-executive-atelier']?._id
    ? [projectMap['vanguard-executive-atelier']._id]
    : [];
  const indProj = projectMap['kinetix-precision-plant']?._id
    ? [projectMap['kinetix-precision-plant']._id]
    : [];
  const resProj = [
    projectMap['serra-niche-residence']?._id,
    projectMap['aurelia-sanctuary-villa']?._id,
  ].filter(Boolean);

  return [
    // =========================================================
    // 1. CORPORATE INTERIOR DESIGN (8 Subcategories)
    // =========================================================
    makeSubcategory({
      title: 'Corporate Office Interior',
      slug: 'corporate-office-interior',
      categoryId: corpId,
      shortDescription:
        'End-to-end corporate workplace architecture balancing brand identity, acoustics, daylight, and high-performance collaboration.',
      description:
        'Our Corporate Office Interior service delivers cohesive turnkey workplaces engineered for modern hybrid teams. From circulation zoning, MEP integration, and acoustic baffling to custom millwork and warm material palettes, every square foot strengthens organizational culture.',
      mainImage: MEDIA.heroSwiperCorporates,
      beforeImage: MEDIA.beforeCorporate,
      gallery: [
        { url: MEDIA.heroSwiperCorporates, caption: 'Executive Workplace Lounge & Core Circulation' },
        { url: MEDIA.corporateBoardroom, caption: 'Fluted Walnut Collaboration Wing' },
        { url: MEDIA.commercial, caption: 'Client Arrival Gallery' },
      ],
      features: [
        { title: 'Activity-Based Spatial Zoning', description: 'Balanced quiet focus zones, agile scrum bays, and townhall social lounges.' },
        { title: 'Acoustic Privacy Engineering', description: 'STC 44+ double-glazed partitions and PET acoustic ceiling clouds.' },
        { title: 'Turnkey MEP & BMS Integration', description: 'Smart HVAC zoning, access control, data cabling, and emergency egress compliance.' },
        { title: 'Circadian Lighting Design', description: 'Glare-free UGR < 19 architectural task and ambient luminaires.' },
      ],
      specifications: [
        { label: 'Scope', value: 'Concept to Turnkey Fit-Out' },
        { label: 'Acoustic Standard', value: 'STC 42 – 46 dB Partitioning' },
        { label: 'Compliance', value: 'NBC Fire Safety & Green Low-VOC' },
      ],
      materials: [
        { name: 'Fluted American Walnut', description: 'Warm executive vertical paneling.' },
        { name: 'Recycled PET Acoustic Felt', description: 'Echo dampening wall and ceiling baffles.' },
        { name: 'Anodized Champagne Aluminum', description: 'Slim-profile demountable glazing frames.' },
      ],
      relatedProjects: corpProj,
      timeline: '10 – 16 Weeks',
      priceIndicator: 'Turnkey Per Sq.Ft Packages',
      order: 0,
      isFeatured: true,
    }),
    makeSubcategory({
      title: 'Office Reception & Lobby Design',
      slug: 'office-reception-lobby-design',
      categoryId: corpId,
      shortDescription:
        'Iconic first-impression reception desks, sculptural stone feature walls, and refined visitor hospitality lounges.',
      description:
        'Your reception lobby sets the tone for every client and candidate visit. We compose architectural arrival experiences anchored by monolithic stone counters, illuminated brass brand signage, discreet security turnstile integration, and hospitality-grade waiting lounges.',
      mainImage: MEDIA.commercial,
      beforeImage: MEDIA.beforeCorporate,
      gallery: [
        { url: MEDIA.commercial, caption: 'Sculpted Reception Desk & Feature Stone Wall' },
        { url: MEDIA.heroSwiperCorporates, caption: 'Visitor Hospitality Lounge' },
        { url: MEDIA.materials, caption: 'Travertine, Brass & Veneer Selection' },
      ],
      features: [
        { title: 'Custom Monolithic Concierge Desk', description: 'Bookmatched marble/travertine or Corian counters with concealed cable risers.' },
        { title: 'Architectural Brand Feature Wall', description: 'Backlit brushed metal logo framing with fluted stone or veneer backdrops.' },
        { title: 'Visitor Hospitality Waiting', description: 'Bespoke upholstered lounge seating with integrated power ports.' },
        { title: 'Discreet Access Integration', description: 'Seamless visitor check-in kiosks and glass speed-gate alignment.' },
      ],
      specifications: [
        { label: 'Lighting', value: 'High-CRI 3000K Grazing & Accent Spots' },
        { label: 'Flooring', value: 'Large-Format Porcelain / Honed Travertine' },
        { label: 'Delivery', value: '4 – 8 Weeks' },
      ],
      materials: [
        { name: 'Honed Roman Travertine', description: 'Timeless architectural stone presence.' },
        { name: 'PVD Brushed Brass', description: 'Tarnish-resistant signature metal trims.' },
        { name: 'Stain-Resistant Bouclé', description: 'Commercial Martindale 80,000+ upholstery.' },
      ],
      relatedProjects: corpProj,
      timeline: '4 – 8 Weeks',
      order: 1,
      isFeatured: true,
    }),
    makeSubcategory({
      title: 'CEO & Director Cabins',
      slug: 'ceo-director-cabins',
      categoryId: corpId,
      shortDescription:
        'Commanding C-suite sanctuaries pairing bespoke timber credenzas, acoustic privacy, and refined conversational lounges.',
      description:
        'Designed for executive clarity and prestige, our CEO & Director Cabins balance monolithic bespoke desks, integrated credenza storage, switchable privacy glass, and private four-seat discussion lounges in warm neutral and antique gold finishes.',
      mainImage: MEDIA.corporateBoardroom,
      beforeImage: MEDIA.beforeCorporate,
      gallery: [
        { url: MEDIA.corporateBoardroom, caption: 'Executive Suite with Private Lounge & Panelling' },
        { url: MEDIA.heroSwiperCorporates, caption: 'Executive Reception Forecourt' },
      ],
      features: [
        { title: 'Bespoke Executive Desk & Credenza', description: 'Wire-managed leather-inlaid desks with custom fluted sideboard cabinetry.' },
        { title: 'Sound-Isolated Glazing & Doors', description: 'Drop-seal acoustic solid-core doors and optional PDLC smart privacy glass.' },
        { title: 'Scene-Based Smart Automation', description: 'Touch dimming presets for focus, video calls, and private meetings.' },
        { title: 'Integrated Hospitality Pantry Nook', description: 'Concealed espresso station and display library.' },
      ],
      specifications: [
        { label: 'Door Acoustic Rating', value: 'STC 42 dB with Automatic Drop Seals' },
        { label: 'Finish Grade', value: 'Quarter-Cut Natural Veneer & Matte PU' },
      ],
      materials: [
        { name: 'Smoked Oak Veneer', description: 'Rich grain depth with low-sheen matte PU finish.' },
        { name: 'Saddle Leather Inlays', description: 'Tactile writing surface and drawer liners.' },
        { name: 'Brushed Bronze Metalwork', description: 'Architectural shelving and hardware.' },
      ],
      relatedProjects: corpProj,
      timeline: '5 – 8 Weeks',
      order: 2,
      isFeatured: true,
    }),
    makeSubcategory({
      title: 'Conference & Meeting Rooms',
      slug: 'conference-meeting-rooms',
      categoryId: corpId,
      shortDescription:
        'AV-ready boardrooms and huddle suites engineered for crystal-clear speech intelligibility and zero visual clutter.',
      description:
        'From 24-seat flagship boardrooms to nimble 6-person client rooms, we integrate acoustic wall treatments, custom power/HDMI pop-up conference tables, dual-screen camera sightlines, and glare-controlled video-conferencing lighting.',
      mainImage: MEDIA.corporateBoardroom,
      beforeImage: MEDIA.beforeCorporate,
      gallery: [
        { url: MEDIA.corporateBoardroom, caption: 'Flagship Travertine & Walnut Boardroom' },
        { url: MEDIA.commercial, caption: 'Glass-Enclosed Huddle Suite' },
      ],
      features: [
        { title: 'Seamless AV & Cable Architecture', description: 'Under-floor trunking, table flip-top power modules, and acoustic soundbars.' },
        { title: 'Reverberation Control (RT60 < 0.5s)', description: 'Micro-perforated timber slats and fabric acoustic wall panels.' },
        { title: 'Camera-Calibrated Lighting', description: 'Soft vertical face illumination eliminating harsh shadows on video calls.' },
        { title: 'Room Scheduling Integration', description: 'Clean doorframe cutouts for tablet booking displays.' },
      ],
      specifications: [
        { label: 'Reverberation Time', value: 'RT60 <= 0.45 Seconds' },
        { label: 'Glazing', value: '12mm + 12mm Laminated Acoustic Glass' },
      ],
      materials: [
        { name: 'Micro-Perforated Walnut Slats', description: 'Concealed mineral wool acoustic backing.' },
        { name: 'Matte Anti-Fingerprint Fenix', description: 'Non-glare table finish ideal under overhead lights.' },
      ],
      relatedProjects: corpProj,
      timeline: '4 – 7 Weeks',
      order: 3,
    }),
    makeSubcategory({
      title: 'Workstation & Open Office Design',
      slug: 'workstation-open-office-design',
      categoryId: corpId,
      shortDescription:
        'High-ergonomic modular workstation clusters, sit-stand desks, biophilic planters, and clean under-desk wire management.',
      description:
        'Open-plan floors thrive on clear acoustics and ergonomic comfort. We plan modular linear, 120-degree, and height-adjustable desk bays paired with acoustic felt desk screens, breakout phone booths, and generous aisle sightlines.',
      mainImage: MEDIA.commercial,
      beforeImage: MEDIA.beforeCorporate,
      gallery: [
        { url: MEDIA.commercial, caption: 'Daylit Modular Workstation Bay' },
        { url: MEDIA.heroSwiperCorporates, caption: 'Breakout Collaboration Zone' },
      ],
      features: [
        { title: 'Modular Workstation Systems', description: 'Aluminum beam-frame clusters with concealed raceways and power pedestals.' },
        { title: 'Acoustic Phone Booths & Focus Nooks', description: 'Ventilated enclosed pods preventing open-floor noise fatigue.' },
        { title: 'Anti-Fatigue Carpet Tile Flooring', description: 'Modular solution-dyed nylon tiles with acoustic cushion backing.' },
      ],
      specifications: [
        { label: 'Desk Ergonomics', value: '740mm Fixed / 650–1250mm Motorized' },
        { label: 'Carpet Acoustic NRC', value: 'NRC 0.30 Impact Sound Reduction' },
      ],
      materials: [
        { name: 'E0 Low-Emission Engineered Wood', description: 'Anti-scratch matte laminate tops.' },
        { name: 'Solution-Dyed Nylon Carpet Tiles', description: 'Easy spot-replacement durability.' },
      ],
      relatedProjects: corpProj,
      timeline: '6 – 10 Weeks',
      order: 4,
    }),
    makeSubcategory({
      title: 'Co-working Space Design',
      slug: 'co-working-space-design',
      categoryId: corpId,
      shortDescription:
        'Flexible hot-desking lounges, private team suites, podcast/zoom booths, and vibrant community cafe hubs.',
      description:
        'Built for multi-tenant adaptability and magnetic member appeal, our co-working interiors pair durable hospitality-grade finishes with flexible private glass suites, hot-desk bars, event bleachers, and acoustic call pods.',
      mainImage: MEDIA.heroSwiperCorporates,
      beforeImage: MEDIA.beforeCorporate,
      gallery: [
        { url: MEDIA.heroSwiperCorporates, caption: 'Community Lounge & Flexible Seating' },
        { url: MEDIA.corporateBoardroom, caption: 'Bookable Member Boardroom' },
      ],
      features: [
        { title: 'High-Density Yet Airy Zoning', description: 'Optimized seat count alongside generous community lounges.' },
        { title: 'Lockable Enterprise Suites', description: 'Scalable demountable partitions adaptable as tenant headcount shifts.' },
        { title: 'High-Durability Finishes', description: 'Commercial quartz communal counters and washable wall finishes.' },
      ],
      specifications: [
        { label: 'Flexibility', value: 'Modular Reconfigurable Suite Partitions' },
        { label: 'Data & Power', value: 'High-Density Underfloor & Ceiling Drops' },
      ],
      materials: [
        { name: 'Terrazzo & Quartzite', description: 'Long-wear bar and hot-desk communal surfaces.' },
        { name: 'Powder-Coated Steel Mesh & Timber', description: 'Contemporary architectural warmth.' },
      ],
      relatedProjects: corpProj,
      timeline: '8 – 14 Weeks',
      order: 5,
    }),
    makeSubcategory({
      title: 'Corporate Cafeteria Design',
      slug: 'corporate-cafeteria-design',
      categoryId: corpId,
      shortDescription:
        'Restorative dining halls and specialty coffee bars combining acoustic comfort, hygienic service lines, and warm seating.',
      description:
        'Transform employee lunchtimes into restorative social rituals. We design corporate cafeterias with grease-resistant anti-slip flooring, acoustic cloud ceilings, booth & bar dining variety, waste-sorting stations, and coordinated pantry exhaust/plumbing.',
      mainImage: MEDIA.homeDining,
      beforeImage: MEDIA.beforeCorporate,
      gallery: [
        { url: MEDIA.homeDining, caption: 'Warm Dining Hall & Feature Lighting' },
        { url: MEDIA.heroSwiperCorporates, caption: 'All-Day Coffee Bar & Lounge Seating' },
      ],
      features: [
        { title: 'Varied Seating Typologies', description: 'Acoustic banquette booths, communal timber tables, and high counter stools.' },
        { title: 'Hygienic Service Counter Design', description: 'Seamless Corian/SS buffet counters with sneeze guards and drainage.' },
        { title: 'Fresh-Air Pantry Extraction', description: 'Coordinated make-up air and odor-isolated prep zones.' },
      ],
      specifications: [
        { label: 'Flooring Slip Rating', value: 'R10 – R11 Anti-Slip Matte Porcelain' },
        { label: 'Cleanability', value: 'Washable Satin Acrylic & Solid Surface' },
      ],
      materials: [
        { name: 'Seamless Acrylic Solid Surface', description: 'Zero-joint stainproof food counters.' },
        { name: 'Kiln-Dried Ash & Cane', description: 'Warm biophilic dining furniture.' },
      ],
      relatedProjects: corpProj,
      timeline: '6 – 10 Weeks',
      order: 6,
    }),
    makeSubcategory({
      title: 'Corporate Training Rooms',
      slug: 'corporate-training-rooms',
      categoryId: corpId,
      shortDescription:
        'Reconfigurable auditoriums and seminar suites with operable acoustic walls, tiered sightlines, and seamless AV projection.',
      description:
        'Designed for workshops, onboarding cohorts, and leadership seminars, our training rooms combine foldable nesting tables, operable acoustic partitions that split one hall into two rooms, dual projection screens, and crisp speech acoustics.',
      mainImage: MEDIA.commercial,
      beforeImage: MEDIA.beforeCorporate,
      gallery: [
        { url: MEDIA.commercial, caption: 'Seminar & Workshop Room Setup' },
        { url: MEDIA.corporateBoardroom, caption: 'Acoustic Wall & Presentation Wall' },
      ],
      features: [
        { title: 'Operable Acoustic Sky-Fold / Sliding Walls', description: 'Convert one large townhall into two isolated training rooms in minutes.' },
        { title: 'Writable Glass & Pin-Up Walls', description: 'Full-height magnetic lacquered glass ideation surfaces.' },
        { title: 'Modular Flip-Top Training Furniture', description: 'Locking caster desks for classroom, U-shape, or cluster layouts.' },
      ],
      specifications: [
        { label: 'Operable Partition STC', value: 'STC 48 – 52 dB Rated Wall System' },
        { label: 'Visual Sightlines', value: 'Anti-Glare Motorized Screens & Blackout Blinds' },
      ],
      materials: [
        { name: 'Magnetic Low-Iron White Glass', description: 'Ghost-free writing walls.' },
        { name: 'Acoustic Fabric Wall Wrapping', description: 'Clear trainer voice intelligibility.' },
      ],
      relatedProjects: corpProj,
      timeline: '5 – 9 Weeks',
      order: 7,
    }),

    // =========================================================
    // 2. INDUSTRIAL INTERIOR DESIGN (10 Subcategories)
    // =========================================================
    makeSubcategory({
      title: 'Factory Office Interior',
      slug: 'factory-office-interior',
      categoryId: indId,
      shortDescription:
        'Dust-isolated administrative offices integrated directly onto plant floors with clear supervisory glass sightlines.',
      description:
        'Bridge executive operations with active manufacturing bays through dust-sealed, thermally insulated, and acoustically isolated Factory Office Interiors—keeping plant heads close to production while preserving corporate office comfort.',
      mainImage: MEDIA.industrial,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.industrial, caption: 'Double-Glazed Plant-View Administrative Suite' },
        { url: MEDIA.heroSwiperIndustrial, caption: 'Elevated Factory Office Mezzanine' },
      ],
      features: [
        { title: 'Positive-Pressure Dust Sealing', description: 'Gasketed steel-glass envelopes shielding computers from shopfloor particulates.' },
        { title: 'Clear Production Oversight Windows', description: 'Full-height safety laminated glazing facing primary assembly lines.' },
        { title: 'Structural Mezzanine Offices', description: 'Space-saving two-tier steel office decks maximizing plant floor area.' },
      ],
      specifications: [
        { label: 'Noise Reduction', value: '35 – 42 dB Shopfloor Attenuation' },
        { label: 'Wall System', value: 'Insulated Rockwool PUF / Gypsum Steel Studs' },
      ],
      materials: [
        { name: 'Powder-Coated Structural Steel', description: 'Impact-resistant industrial framing.' },
        { name: 'Acoustic Laminated Glass', description: 'Clear visibility with plant noise isolation.' },
      ],
      relatedProjects: indProj,
      timeline: '6 – 12 Weeks',
      order: 8,
      isFeatured: true,
    }),
    makeSubcategory({
      title: 'Manufacturing Unit Interior',
      slug: 'manufacturing-unit-interior',
      categoryId: indId,
      shortDescription:
        'Heavy-duty epoxy & PU flooring, chemical-resistant wall claddings, clear safety striping, and high-bay LED architecture.',
      description:
        'Engineered for continuous multi-shift operation, our Manufacturing Unit Interiors integrate self-leveling epoxy/PU screeds rated for heavy forklift traffic, washable hygienic wall linings, compressed-air/electrical drops, and glare-free precision lighting.',
      mainImage: MEDIA.heroSwiperIndustrial,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.heroSwiperIndustrial, caption: 'High-Bay Manufacturing Line & Epoxy Floor' },
        { url: MEDIA.industrial, caption: 'Safety-Zoned Production Aisles' },
      ],
      features: [
        { title: 'Self-Leveling Epoxy & PU Flooring', description: '2mm–6mm abrasion-, oil-, and thermal-shock-resistant seamless floors.' },
        { title: 'Color-Coded 5S Floor Striping', description: 'Laser-aligned pedestrian walkways, forklift lanes, and pallet staging.' },
        { title: 'IP65 High-Bay Task Lighting', description: '500–750 lux glare-free illumination across precision assembly benches.' },
      ],
      specifications: [
        { label: 'Floor Compressive Strength', value: '> 65 N/mm² Forklift Rated' },
        { label: 'Lighting Uniformity', value: 'Uo >= 0.70 DIALux Certified' },
      ],
      materials: [
        { name: 'Solvent-Free Polyurethane Concrete', description: 'Extreme chemical & thermal impact resistance.' },
        { name: 'Fire-Retardant Wall Cladding', description: 'Easy pressure-wash maintenance.' },
      ],
      relatedProjects: indProj,
      timeline: '8 – 16 Weeks',
      order: 9,
      isFeatured: true,
    }),
    makeSubcategory({
      title: 'Warehouse Interior Design',
      slug: 'warehouse-interior-design',
      categoryId: indId,
      shortDescription:
        'High-bay selective racking layouts, FM2 laser-leveled floors, dock marshaling zones, and motion-sensor aisle lighting.',
      description:
        'Maximize cubic storage density and turnaround speed inside logistics centers. We design selective & VNA racking clearances, dispatch manager pods, battery-charging safety bays, super-flat abrasion-hardened floors, and occupancy-dimming LED aisles.',
      mainImage: MEDIA.industrial,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.industrial, caption: 'High-Bay Logistics & Pallet Dispatch Bay' },
        { url: MEDIA.heroSwiperIndustrial, caption: 'Clear-Span Illuminated Storage Floor' },
      ],
      features: [
        { title: 'Selective & Heavy-Duty Racking Plans', description: 'Forklift turning-radius optimization and rack-end guard protection.' },
        { title: 'Densified / Epoxy Warehouse Slabs', description: 'Dustproof lithium-silicate polished or epoxy-coated logistics floors.' },
        { title: 'Daylight-Harvesting Aisle LEDs', description: 'PIR occupancy sensors reducing warehouse lighting energy by 40%.' },
      ],
      specifications: [
        { label: 'Rack Load Capacity', value: 'Up to 3,500 kg per Beam Level' },
        { label: 'Aisle Illumination', value: '200 – 300 Lux Vertical Rack Readability' },
      ],
      materials: [
        { name: 'Cold-Formed Structural Steel', description: 'Seismic-braced pallet storage.' },
        { name: 'Lithium-Silicate Floor Densifier', description: 'Zero-dust tire-mark resistant slab.' },
      ],
      relatedProjects: indProj,
      timeline: '6 – 14 Weeks',
      order: 10,
      isFeatured: true,
    }),
    makeSubcategory({
      title: 'Industrial Reception Area',
      slug: 'industrial-reception-area',
      categoryId: indId,
      shortDescription:
        'Authoritative factory visitor lobbies showcasing company heritage, safety PPE stations, and executive client arrival.',
      description:
        'Welcome global auditors, OEM partners, and VIP delegations to your plant with pride. Our Industrial Reception Areas blend rugged architectural steel, warm timber accents, digital safety induction screens, PPE visitor lockers, and product display vitrines.',
      mainImage: MEDIA.commercial,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.commercial, caption: 'Plant Corporate Arrival & Heritage Wall' },
        { url: MEDIA.industrial, caption: 'Safety Briefing & Product Showcase Corridor' },
      ],
      features: [
        { title: 'Product Heritage & Engineering Showcase', description: 'Illuminated display vitrines for precision components and certifications.' },
        { title: 'Visitor Safety & PPE Induction Zone', description: 'Built-in safety helmet/vest cabinetry and interactive orientation screens.' },
        { title: 'Heavy-Duty Luxury Surfaces', description: 'Footfall-proof granite, brushed Corten/brass steel, and oak accents.' },
      ],
      specifications: [
        { label: 'Wear Rating', value: 'PEI Class 5 Heavy Commercial' },
        { label: 'Delivery', value: '4 – 7 Weeks' },
      ],
      materials: [
        { name: 'Flamed Black Granite & Oak', description: 'High-durability architectural contrast.' },
        { name: 'Blackened Mild Steel', description: 'Authentic industrial craftsmanship.' },
      ],
      relatedProjects: indProj,
      timeline: '4 – 7 Weeks',
      order: 11,
    }),
    makeSubcategory({
      title: 'Production Floor Planning',
      slug: 'production-floor-planning',
      categoryId: indId,
      shortDescription:
        'Lean material-flow zoning, ergonomic assembly line layouts, utility drops, and ISO/EHS safety signage planning.',
      description:
        'Eliminate bottlenecks before laying a single brick. Our Production Floor Planning aligns raw-material receiving, lean assembly cells, overhead utility busbars, compressed air headers, emergency eye-wash/exit routes, and supervisor line-of-sight.',
      mainImage: MEDIA.heroSwiperIndustrial,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.heroSwiperIndustrial, caption: 'Lean Flow Assembly & Line Zoning' },
        { url: MEDIA.industrial, caption: 'Dedicated Utility & Corridor Architecture' },
      ],
      features: [
        { title: 'Lean U-Cell & Straight-Line Flows', description: 'Minimized WIP travel distances and zero cross-traffic bottlenecks.' },
        { title: 'Overhead Utility Grid Integration', description: 'Organized cable trays, pneumatic drops, and busbar trunking.' },
        { title: 'EHS & Fire-Lane Compliance', description: 'Unobstructed 1.8m+ egress corridors and clearly marked assembly points.' },
      ],
      specifications: [
        { label: 'Deliverables', value: '2D AutoCAD Flow Plans + 3D Bay Views' },
        { label: 'Standards', value: '5S, ISO 9001 & Factory Act Safety Norms' },
      ],
      materials: [
        { name: 'PU Safety Line Coatings', description: 'Permanent solvent-resistant aisle marking.' },
        { name: 'ESD Anti-Static Mats & Tiles', description: 'Optional electronics-safe grounding.' },
      ],
      relatedProjects: indProj,
      timeline: '3 – 6 Weeks',
      order: 12,
    }),
    makeSubcategory({
      title: 'Industrial Staff & Break Rooms',
      slug: 'industrial-staff-break-rooms',
      categoryId: indId,
      shortDescription:
        'Ergonomic locker changing rooms, acoustic rest lounges, hydration bars, and bright morale-boosting shift rest zones.',
      description:
        'Well-rested teams sustain higher precision and retention. We create clean, ventilated staff locker rooms, wash-up stations, hygienic break lounges, and quiet shift-rest rooms engineered for rapid sanitation between shifts.',
      mainImage: MEDIA.homeDining,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.homeDining, caption: 'Bright Rest & Tea Refreshment Lounge' },
        { url: MEDIA.industrial, caption: 'Ventilated Locker & Changing Zone' },
      ],
      features: [
        { title: 'Ventilated Steel & Compact-HPL Lockers', description: 'Sloped dust-proof tops and heavy-duty moisture-resistant carcasses.' },
        { title: 'Acoustically Quiet Rest Zone', description: 'Separated from press/machinery noise with comfortable wipe-clean seating.' },
        { title: 'Touchless Wash & Hydration Stations', description: 'Commercial grade sinks, RO drinking points, and anti-slip tiles.' },
      ],
      specifications: [
        { label: 'Moisture Rating', value: 'Phenolic Compact HPL (Zero Swell)' },
        { label: 'Ventilation', value: '10 – 12 Air Changes per Hour' },
      ],
      materials: [
        { name: 'Compact Phenolic HPL Board', description: '12mm impact- and humidity-proof partitions.' },
        { name: 'SS 304 Brushed Hardware', description: 'Rust-free hinges and locker fittings.' },
      ],
      relatedProjects: indProj,
      timeline: '4 – 8 Weeks',
      order: 13,
    }),
    makeSubcategory({
      title: 'Quality Control Room Design',
      slug: 'quality-control-room-design',
      categoryId: indId,
      shortDescription:
        'Temperature-stabilized, vibration-damped metrology & inspection suites with CRI 95+ shadow-free calibration lighting.',
      description:
        'Precision inspection demands zero environmental interference. Our Quality Control Rooms integrate vibration-isolated granite bench zones, HVAC temperature/humidity stabilization (+/-1°C options), CRI 95+ inspection lighting, and dust-free anti-static flooring.',
      mainImage: MEDIA.industrial,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.industrial, caption: 'Metrology & Precision QC Room Enclosure' },
        { url: MEDIA.heroSwiperIndustrial, caption: 'Shadowless Task Lighting Over Calibration Bench' },
      ],
      features: [
        { title: 'Shadow-Free High-CRI Inspection Lighting', description: '750–1000 lux CRI 95+ luminaires revealing micro-surface defects cleanly.' },
        { title: 'Vibration-Isolated & ESD Flooring', description: 'Conductive/dissipative epoxy or vinyl protecting CMM & optical gauges.' },
        { title: 'Flush Clean-Cove Joinery', description: 'Dust-free sealed perimeter glazing and airlock entry doors.' },
      ],
      specifications: [
        { label: 'Lux Level', value: '750 – 1,000 Lux (CRI >= 92)' },
        { label: 'Air Filtration', value: 'HEPA / Fine Particulate Positive Pressure' },
      ],
      materials: [
        { name: 'Anti-Static ESD Vinyl / Epoxy', description: 'Controlled electrical resistance 10^6–10^9 ohms.' },
        { name: 'Granite Metrology Benches', description: 'Heavy-mass vibration stability.' },
      ],
      relatedProjects: indProj,
      timeline: '5 – 9 Weeks',
      order: 14,
    }),
    makeSubcategory({
      title: 'Industrial Control Room Design',
      slug: 'industrial-control-room-design',
      categoryId: indId,
      shortDescription:
        '24/7 SCADA command consoles, multi-monitor video walls, anti-glare dimmable lighting, and raised access flooring.',
      description:
        'Mission-critical plant control rooms built around ISO 11064 ergonomics: continuous 24/7 operator consoles, curved multi-display SCADA video walls, raised access flooring for clean redundant power/fiber routing, and eye-strain-free indirect lighting.',
      mainImage: MEDIA.heroSwiperIndustrial,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.heroSwiperIndustrial, caption: '24/7 SCADA Monitoring Console Suite' },
        { url: MEDIA.corporateBoardroom, caption: 'Glass Viewing Gallery & Acoustic Control Wall' },
      ],
      features: [
        { title: 'ISO 11064 Ergonomic Operator Consoles', description: 'Viewing-angle optimized curved consoles with redundant power & KVM trays.' },
        { title: 'Raised Access Server Flooring', description: '300mm–450mm underfloor plenum for clean fiber, UPS, and cooling air.' },
        { title: 'Zero-Screen-Glare Dimming Control', description: 'Indirect perimeter coves avoiding reflections across video walls.' },
      ],
      specifications: [
        { label: 'Ergonomic Benchmark', value: 'ISO 11064 Control Center Compliance' },
        { label: 'Raised Floor Load', value: '1,250 kg/m² Heavy Equipment Rated' },
      ],
      materials: [
        { name: 'Anti-Static Calcium Sulphate Access Floor', description: 'Fire-rated underfloor utility access.' },
        { name: 'Matte Acoustic Micro-Laminate', description: 'Zero glare and fatigue-free contrast.' },
      ],
      relatedProjects: indProj,
      timeline: '6 – 11 Weeks',
      order: 15,
    }),
    makeSubcategory({
      title: 'Laboratory Interior Design',
      slug: 'laboratory-interior-design',
      categoryId: indId,
      shortDescription:
        'Chemical-resistant phenolic resin workbenches, fume-hood coordination, antimicrobial seamless vinyl, and safety showers.',
      description:
        'Purpose-built R&D, pharma, and testing laboratories integrating acid/solvent-resistant epoxy & phenolic benchtops, coordinated fume-hood exhaust ducts, emergency eyewash zones, seamless heat-welded coving floors, and organized reagent storage.',
      mainImage: MEDIA.studioMaterialsGallery || MEDIA.materials,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.materials, caption: 'Chemical-Resistant Surfaces & Testing Workstations' },
        { url: MEDIA.industrial, caption: 'Clean-Wall Partitioned Lab Suite' },
      ],
      features: [
        { title: 'Chemical-Proof Phenolic & Epoxy Tops', description: 'Acid, alkali, and 180°C heat-resistant laboratory island benches.' },
        { title: 'Seamless Heat-Welded Coved Vinyl', description: 'Zero bacteria/spill traps along wall-to-floor junctions.' },
        { title: 'Utility Spine & Fume Extraction', description: 'Integrated vacuum, gas, DI water, and GFCI lab power outlets.' },
      ],
      specifications: [
        { label: 'Worktop Resistance', value: 'SEFA 8 Chemical & Impact Tested' },
        { label: 'Flooring', value: '2mm Homogeneous Antibacterial PVC Coving' },
      ],
      materials: [
        { name: '20mm Lab-Grade Epoxy Resin', description: 'Impervious to harsh solvents and reagents.' },
        { name: 'SS 316 Sinks & Lab Faucets', description: 'Corrosion-proof laboratory plumbing.' },
      ],
      relatedProjects: indProj,
      timeline: '8 – 14 Weeks',
      order: 16,
    }),
    makeSubcategory({
      title: 'Industrial Canteen Design',
      slug: 'industrial-canteen-design',
      categoryId: indId,
      shortDescription:
        'High-capacity hygienic factory dining halls with SS banquettes, batch kitchen flow, floor drains, and rapid cleanup.',
      description:
        'Engineered to serve hundreds of workers comfortably across tight shift windows: we integrate slip-proof epoxy/vitrified flooring with SS trench drains, cantilevered clean-sweep dining tables, insulated buffet lines, and high-volume exhaust hoods.',
      mainImage: MEDIA.homeDining,
      beforeImage: MEDIA.beforeIndustrial,
      gallery: [
        { url: MEDIA.homeDining, caption: 'High-Capacity Hygienic Canteen Dining Hall' },
        { url: MEDIA.industrial, caption: 'Organized Tray Return & Wash Area' },
      ],
      features: [
        { title: 'Rapid Shift Flow Zoning', description: 'Separated tray-pickup, dining, hand-wash, and scullery return loops.' },
        { title: 'Cantilevered Easy-Mop Dining Furniture', description: 'Heavy-duty SS frames with seamless molded tops for fast floor hosing.' },
        { title: 'Commercial Kitchen & Grease Trap Coordination', description: 'Dedicated floor slopes, SS channel drains, and fresh air supply.' },
      ],
      specifications: [
        { label: 'Flooring', value: 'Anti-Skid R11 Heavy-Duty PU / Vitrified' },
        { label: 'Hygiene', value: 'FSSAI Compliant Washable Dado Wall Tiles' },
      ],
      materials: [
        { name: 'Food-Grade SS 304', description: 'Counters, sinks, and serving partitions.' },
        { name: 'High-Pressure Compact Laminate', description: 'Impervious dining tabletops.' },
      ],
      relatedProjects: indProj,
      timeline: '6 – 12 Weeks',
      order: 17,
    }),

    // =========================================================
    // 3. RESIDENTIAL INTERIOR DESIGN (10 Subcategories)
    // =========================================================
    makeSubcategory({
      title: 'Living Room Interior',
      slug: 'living-room-interior',
      categoryId: resId,
      shortDescription:
        'Sculptural limewash walls, custom floating media consoles, layered warm lighting, and bespoke lounge compositions.',
      description:
        'The emotional heart of your home. We craft serene living rooms blending mineral limewash, fluted white oak or walnut paneling, travertine coffee tables, concealed AC linear diffusers, and curated warm-dimming chandeliers.',
      mainImage: MEDIA.livingRoomShowcase,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.livingRoomShowcase, caption: 'Architectural Living Villa & Open Horizon Lounge' },
        { url: MEDIA.heroSwiperResidential, caption: 'Sunlit Double-Height Living Room' },
        { url: MEDIA.materials, caption: 'Stone, Linen & Oak Palette' },
      ],
      features: [
        { title: 'Architectural Wall Treatments', description: 'Hand-troweled mineral limewash, fluted oak ribs, and arched niches.' },
        { title: 'Bespoke Concealed Media Walls', description: 'Hidden wiring, acoustic fabric speaker panels, and floating stone ledges.' },
        { title: 'Layered Warm Dimming Scenes', description: '2700K indirect coves, picture accent spots, and feature pendants.' },
        { title: 'Custom Upholstered Seating Plans', description: 'Proportioned sofa & accent chair layouts maximizing conversation.' },
      ],
      specifications: [
        { label: 'Joinery Finish', value: 'Natural Veneer with Matte Italian PU' },
        { label: 'Lighting Temp', value: '2700K – 3000K Warm CRI 90+' },
      ],
      materials: [
        { name: 'Italian Mineral Limewash', description: 'Zero-VOC velvety plaster texture.' },
        { name: 'Honed Roman Travertine', description: 'Monolithic hearth and plinth surfaces.' },
        { name: 'Belgian Linen & Bouclé', description: 'Breathable soft upholstery.' },
      ],
      relatedProjects: resProj,
      timeline: '6 – 10 Weeks',
      order: 18,
      isFeatured: true,
    }),
    makeSubcategory({
      title: 'Bedroom Interior',
      slug: 'bedroom-interior',
      categoryId: resId,
      shortDescription:
        'Restorative master suites with upholstered headboards, walk-in closets, concealed dressing vanities, and blackout calm.',
      description:
        'Crafted for deep rest and effortless mornings. Every bedroom blends tactile acoustic headboard walls, fluted glass wardrobes with motion-lit hanging rails, quiet bedside reading sconces, and warm hardwood or seamless flooring.',
      mainImage: MEDIA.aboutBedroom,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.aboutBedroom, caption: 'Serene Oak & Upholstered Master Sanctuary' },
        { url: MEDIA.residentialBathStudy, caption: 'Connecting Dressing & Spa Passage' },
      ],
      features: [
        { title: 'Architectural Headboard Wall', description: 'Curved timber slats, suede acoustic paneling, and integrated side tables.' },
        { title: 'Modular & Walk-In Wardrobes', description: 'Soft-close Blum/Hettich internals, sensor LEDs, and fluted bronze glass.' },
        { title: 'Layered Sleep Lighting & Sheer/Blackout Tracks', description: 'Recessed motorized curtain pockets and low-glare reading lamps.' },
      ],
      specifications: [
        { label: 'Hardware Warranty', value: '10-Year Soft-Close Mechanism Assurance' },
        { label: 'Core Material', value: 'BWP Marine / calibrated HDHMR Moisture-Proof' },
      ],
      materials: [
        { name: 'Kiln-Dried White Oak', description: 'Warm organic bedroom calm.' },
        { name: 'Fluted Bronze Glass', description: 'Refined wardrobe translucency.' },
      ],
      relatedProjects: resProj,
      timeline: '5 – 9 Weeks',
      order: 19,
      isFeatured: true,
    }),
    makeSubcategory({
      title: 'Modular Kitchen Design',
      slug: 'modular-kitchen-design',
      categoryId: resId,
      shortDescription:
        'Precision ergonomic kitchens featuring monolithic quartz islands, tall appliance towers, and German soft-close hardware.',
      description:
        'Where culinary joy meets Swiss-precision joinery. We engineer L-shaped, U-shaped, parallel, and island kitchens with scratch-proof quartz/porcelain countertops, corner pantry carousels, concealed chimney ducting, and under-cabinet LED task lights.',
      mainImage: MEDIA.homeDining,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.homeDining, caption: 'Sculptural Kitchen Island & Warm Oak Joinery' },
        { url: MEDIA.materials, caption: 'Quartzite Countertops & Fluted Veneer' },
      ],
      features: [
        { title: 'Ergonomic Work-Triangle Planning', description: 'Zero-clash cooking, prep, and wet-sink zoning with pull-out pantry towers.' },
        { title: 'Moisture-Proof Carcass Engineering', description: 'BWP Marine Plywood / High-Density HMR resisting steam and spills.' },
        { title: 'Integrated Built-In Appliances', description: 'Flush alignment for ovens, dishwashers, refrigerators, and concealed hobs.' },
      ],
      specifications: [
        { label: 'Hardware', value: 'Blum / Hettich Soft-Close Tandem & Legrabox' },
        { label: 'Warranty', value: '10-Year Structural Carcass Warranty' },
      ],
      materials: [
        { name: 'Matte Acrylic / Anti-Fingerprint Laminate', description: 'Smudge-free wipeable shutters.' },
        { name: 'Engineered Quartz / Sintered Stone', description: 'Non-porous stainproof counters.' },
      ],
      relatedProjects: resProj,
      timeline: '4 – 8 Weeks',
      order: 20,
      isFeatured: true,
    }),
    makeSubcategory({
      title: 'Dining Room Interior',
      slug: 'dining-room-interior',
      categoryId: resId,
      shortDescription:
        'Warm architectural dining rooms centered around monolithic stone tables, crockery vitrines, and sculptural chandeliers.',
      description:
        'Designed for lingering conversations and celebration. Our Dining Room Interiors pair bespoke marble or live-edge timber dining tables with illuminated bar & crockery cabinets, decorative wall molding, and warm CRI 95+ pendant chandeliers.',
      mainImage: MEDIA.homeDining,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.homeDining, caption: 'Monolithic Travertine Dining Composition' },
        { url: MEDIA.heroSwiperResidential, caption: 'Open Living-to-Dining Vista' },
      ],
      features: [
        { title: 'Illuminated Crockery & Bar Credenza', description: 'Fluted glass doors, warm shelf LEDs, and wine bottle racks.' },
        { title: 'Statement Overhead Pendant Centering', description: 'Structural ceiling reinforcement and dimmable dining scene lighting.' },
        { title: 'Acoustic Softening & Rug Zoning', description: 'Drapery and acoustic balance keeping family dinners intimate.' },
      ],
      specifications: [
        { label: 'Table Clearance', value: '900mm+ Ergonomic Chair Pullout Envelope' },
        { label: 'Finish', value: 'Stain-Sealed Natural Stone & Matte Timber' },
      ],
      materials: [
        { name: 'Honed Travertine & Brass', description: 'Sculptural dining centerpieces.' },
        { name: 'Backlit Onyx / Fluted Glass', description: 'Soft bar and crockery glow.' },
      ],
      relatedProjects: resProj,
      timeline: '4 – 7 Weeks',
      order: 21,
    }),
    makeSubcategory({
      title: 'Bathroom Interior',
      slug: 'bathroom-interior',
      categoryId: resId,
      shortDescription:
        'Spa-inspired dry/wet zoned bathrooms with floating travertine vanities, backlit mirrors, and concealed diverters.',
      description:
        'Transform everyday routines into spa rituals. We execute complete waterproofing, proper drain slopes, recessed wall niches, frameless walk-in shower glass, anti-fog backlit mirrors, and brushed champagne brass concealed sanitaryware.',
      mainImage: MEDIA.residentialBathStudy,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.residentialBathStudy, caption: 'Fluted Travertine Vanity & Brass Fixtures' },
        { url: MEDIA.aboutBedroom, caption: 'Connected Ensuite Dressing Zone' },
      ],
      features: [
        { title: 'Clear Dry & Wet Shower Partitioning', description: '10mm toughened low-iron glass enclosures with concealed channels.' },
        { title: 'Two-Coat Elastomeric Waterproofing', description: 'Tested sunken slab sealing preventing dampness permanently.' },
        { title: 'Recessed LED Shower Niches & Floating Vanities', description: 'Clutter-free bottle shelves and moisture-resistant oak drawers.' },
      ],
      specifications: [
        { label: 'Flooring Slip Rating', value: 'Matte Anti-Skid R10 Large-Format Porcelain' },
        { label: 'Waterproofing', value: '48-Hour Ponding Test Verified' },
      ],
      materials: [
        { name: 'Large-Format Porcelain & Travertine', description: 'Minimal grout lines for easy hygiene.' },
        { name: 'PVD Brushed Champagne Fixtures', description: 'Corrosion-proof concealed valves.' },
      ],
      relatedProjects: resProj,
      timeline: '4 – 7 Weeks',
      order: 22,
    }),
    makeSubcategory({
      title: "Kids' Room Design",
      slug: 'kids-room-design',
      categoryId: resId,
      shortDescription:
        'Playful, adaptable grow-with-me bedrooms featuring rounded timber edges, ergonomic study nooks, and non-toxic paints.',
      description:
        "Thoughtfully designed to evolve from early childhood into teen study years. Our Kids' Room Designs prioritize child-safe rounded furniture corners, zero-VOC washable paints, loft/trundle storage beds, pin-up study walls, and abundant book storage.",
      mainImage: MEDIA.aboutBedroom,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.aboutBedroom, caption: 'Warm Adaptable Bedroom & Study Alcove' },
        { url: MEDIA.hero, caption: 'Soft Non-Toxic Pastel & Timber Accents' },
      ],
      features: [
        { title: 'Child-Safe Rounded Joinery', description: 'Soft-chamfered edges, anti-tip wall anchors, and soft-close drawers.' },
        { title: 'Dedicated Study & Reading Corner', description: 'Glare-free task lighting, magnetic pinboards, and tiered bookshelves.' },
        { title: 'Adaptable Grow-With-Me Palette', description: 'Neutral timber base paired with swappable accent textiles and murals.' },
      ],
      specifications: [
        { label: 'Paint & Adhesives', value: 'Zero-VOC, Washable Child-Safe Finishes' },
        { label: 'Storage', value: 'Under-Bed Drawers + Modular Toy Cubbies' },
      ],
      materials: [
        { name: 'Birch Ply & Matte Pastel Lacquer', description: 'Smooth splinter-free craftsmanship.' },
        { name: 'Washable Stain-Guard Wall Paint', description: 'Easy crayon and scuff cleanup.' },
      ],
      relatedProjects: resProj,
      timeline: '4 – 7 Weeks',
      order: 23,
    }),
    makeSubcategory({
      title: 'Home Office Design',
      slug: 'home-office-design',
      categoryId: resId,
      shortDescription:
        'Quiet executive home studies featuring built-in library shelving, flattering video-call lighting, and zero cable clutter.',
      description:
        'Focus effortlessly from home in a studio-grade study tailored to your work rituals. We design floor-to-ceiling book cabinetry, acoustic backing walls, concealed printer & router drawers, and ergonomic leather/oak worktables.',
      mainImage: MEDIA.residentialBathStudy,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.residentialBathStudy, caption: 'Bespoke White Oak Study & Built-In Shelving' },
        { url: MEDIA.corporateBoardroom, caption: 'Quiet Acoustic Wood-Paneled Backdrop' },
      ],
      features: [
        { title: 'Camera-Ready Library Backdrop', description: 'Integrated warm shelf LED strips framing curated art and books.' },
        { title: 'Concealed Tech & Cable Dock', description: 'Flush power grommets, ventilated CPU/NAS cabinets, and hidden power bricks.' },
        { title: 'Balanced Natural + Glare-Free Task Light', description: 'Key-light sconce angles optimized for long focus and Zoom clarity.' },
      ],
      specifications: [
        { label: 'Desk Depth', value: '700mm – 800mm Dual-Monitor Ergonomic Clearance' },
        { label: 'Power', value: 'Dedicated UPS Line + Cat6 LAN Drop' },
      ],
      materials: [
        { name: 'Quarter-Cut White Oak', description: 'Calm tactile focus atmosphere.' },
        { name: 'Acoustic Felt Backings', description: 'Crisp microphone clarity on calls.' },
      ],
      relatedProjects: resProj,
      timeline: '3 – 6 Weeks',
      order: 24,
    }),
    makeSubcategory({
      title: 'Pooja Room Design',
      slug: 'pooja-room-design',
      categoryId: resId,
      shortDescription:
        'Sacred architectural mandirs crafted in carved Makrana marble, teak CNC jaali screens, and brass diya coves.',
      description:
        'A serene spiritual sanctuary rooted in craft and reverence. We compose standalone Pooja Rooms or integrated living-room mandir alcoves using backlit CNC stone/brass jaali panels, ventilated brass bell niches, marble pedestals, and concealed incense/drawer storage.',
      mainImage: MEDIA.hero,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.hero, caption: 'Calm Sculpted Niche & Warm Sanctuary Glow' },
        { url: MEDIA.materials, caption: 'Makrana Marble, Teak & Brass Detailing' },
      ],
      features: [
        { title: 'CNC Carved Stone & Timber Jaali', description: 'Intricate backlit lattice screens filtering warm golden light.' },
        { title: 'Heat-Safe Brass Diya Ledge', description: 'Non-combustible stone shelf with discreet soot/smoke ventilation.' },
        { title: 'Hidden Ritual Drawer Cabinetry', description: 'Push-to-open drawers for puja vessels, camphor, and holy texts.' },
      ],
      specifications: [
        { label: 'Backlighting', value: 'Warm 2700K Diffused Opal Acrylic Backing' },
        { label: 'Stonework', value: 'Sealed Non-Yellowing White Marble' },
      ],
      materials: [
        { name: 'White Makrana / Statuario Marble', description: 'Sacred purity and timeless sheen.' },
        { name: 'Burma Teak & Cast Brass', description: 'Traditional bells and carved architraves.' },
      ],
      relatedProjects: resProj,
      timeline: '3 – 5 Weeks',
      order: 25,
    }),
    makeSubcategory({
      title: 'Balcony & Terrace Design',
      slug: 'balcony-terrace-design',
      categoryId: resId,
      shortDescription:
        'All-weather outdoor lounges with WPC timber decking, vertical planter walls, pergola canopies, and warm lantern lighting.',
      description:
        'Extend your living space into the open sky. We transform apartment balconies and rooftop terraces into weather-proof retreats featuring composite teak decking over waterproof drains, automatic drip-irrigated vertical gardens, weatherproof lounge chairs, and soft IP65 evening lighting.',
      mainImage: MEDIA.heroSwiperResidential,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.heroSwiperResidential, caption: 'Indoor-Outdoor Terrace Lounge Panorama' },
        { url: MEDIA.hero, caption: 'Evening Warm Lantern Ambience' },
      ],
      features: [
        { title: 'All-Weather WPC Decking & Outdoor Stone', description: 'UV-stabilized, splinter-free timber-look tiles over drainage mats.' },
        { title: 'Biophilic Planter Walls & Pergolas', description: 'Powder-coated louvered pergolas and concealed drip irrigation.' },
        { title: 'IP65 Architectural Outdoor Lighting', description: 'Warm step lights, bollard accents, and dimmable ceiling sconces.' },
      ],
      specifications: [
        { label: 'Weather Rating', value: 'IP65 Fixtures & UV-Tested Outdoor Fabrics' },
        { label: 'Drainage', value: 'Pedestal Deck System Preserving Floor Slopes' },
      ],
      materials: [
        { name: 'Co-Extruded WPC Decking', description: 'Rain, sun, and termite proof.' },
        { name: 'Outdoor Olefin Sunbrella Fabrics', description: 'Fade-resistant outdoor cushions.' },
      ],
      relatedProjects: resProj,
      timeline: '3 – 6 Weeks',
      order: 26,
    }),
    makeSubcategory({
      title: 'Complete Home Interior',
      slug: 'complete-home-interior',
      categoryId: resId,
      shortDescription:
        'Comprehensive turnkey design & execution for apartments, penthouses, and villas—every room orchestrated under one roof.',
      description:
        'From raw bare-shell handover to styled housewarming, our Complete Home Interior package unites civil modifications, electrical/plumbing rewiring, false ceilings, bespoke modular kitchens, wardrobes, bathrooms, lighting, furniture, and soft styling with single-point accountability.',
      mainImage: MEDIA.heroSwiperResidential,
      beforeImage: MEDIA.beforeResidential,
      gallery: [
        { url: MEDIA.heroSwiperResidential, caption: 'Turnkey Penthouse Living & Courtyard' },
        { url: MEDIA.homeDining, caption: 'Custom Kitchen & Travertine Dining' },
        { url: MEDIA.aboutBedroom, caption: 'Master Bedroom Suite' },
        { url: MEDIA.residentialBathStudy, caption: 'Spa Ensuite & Walk-In Study' },
      ],
      features: [
        { title: 'Single-Point Turnkey Execution', description: 'Architecture, MEP, millwork, lighting, procurement, and decor seamlessly coordinated.' },
        { title: 'Guaranteed Timeline & Transparent BOQ', description: 'Itemized material specifications locked prior to site mobilization.' },
        { title: 'Photorealistic 3D Walkthroughs', description: 'Sign off every room texture, paint shade, and light fixture beforehand.' },
        { title: '10-Year Craftsmanship Assurance', description: 'Post-handover maintenance support and certified hardware warranties.' },
      ],
      specifications: [
        { label: 'Scope', value: 'Full Apartment, Penthouse & Villa Turnkey' },
        { label: 'Warranty', value: 'Up to 10 Years on Modular Joinery' },
        { label: 'Design + Build', value: '14 – 24 Weeks End-to-End' },
      ],
      materials: [
        { name: 'BWP Marine Ply & German Hardware', description: 'Enduring cabinetry skeleton.' },
        { name: 'Italian Marble, Oak & Mineral Limewash', description: 'Signature quiet luxury palette.' },
      ],
      relatedProjects: resProj,
      timeline: '14 – 24 Weeks',
      priceIndicator: 'Bespoke Full-Home Packages',
      order: 27,
      isFeatured: true,
    }),
    ...(renovationId
      ? [
          // =========================================================
          // 4. RENOVATION (1 Subcategory: Electrical)
          // =========================================================
          makeSubcategory({
            title: 'Electrical',
            slug: 'electrical',
            categoryId: renovationId,
            shortDescription:
              'Certified electrical rewiring, DB panel upgrades, balanced load distribution, smart automation, and earthing compliance for renovated spaces.',
            description:
              'Our Electrical renovation service modernizes aging infrastructure safely and discreetly without disrupting architectural finishes. From FRLS copper rewiring, MCCB/RCBO distribution boards, surge protection, and concealed conduit routing to layered architectural lighting control and earthing audits, every installation meets strict BIS/IE safety standards.',
            mainImage: MEDIA.renovationElectrical,
            beforeImage: MEDIA.beforeCorporate,
            gallery: [
              { url: MEDIA.renovationElectrical, caption: 'Flush Champagne Brass Smart Switching & 2700K Cove Lighting' },
              { url: MEDIA.heroSwiperRenovation, caption: 'Complete Structural & Electrical Space Transformation' },
              { url: MEDIA.renovationSpatial, caption: 'Recessed Indirect Coffer Illumination & Glass Partitions' },
              { url: MEDIA.renovationKitchen, caption: 'Integrated Under-Cabinet LED & Appliance Circuit Zoning' },
            ],
            features: [
              {
                title: 'Complete FRLS Rewiring & Load Balancing',
                description: 'Color-coded flame-retardant copper circuits sized for modern HVAC, kitchen, and workstation loads.',
              },
              {
                title: 'Smart DB Panels & Surge Protection',
                description: 'Labeled MCB, RCCB/RCBO, and SPD protection assemblies engineered to prevent overload and leakage faults.',
              },
              {
                title: 'Concealed Lighting & Automation Routing',
                description: 'Dedicated neutral-wire provisions for DALI dimming, cove LED drivers, motion sensors, and smart keypads.',
              },
              {
                title: 'Dedicated Earthing & Safety Certification',
                description: 'Copper plate/chemical earthing, Megger insulation testing, and as-built single-line circuit documentation.',
              },
            ],
            specifications: [
              { label: 'Scope', value: 'Rewiring, DB Upgrades, Lighting & Earthing Renovation' },
              { label: 'Wiring Standard', value: 'IS 694 FRLS Multi-Strand Copper' },
              { label: 'Protection', value: 'MCCB, 30mA RCBO & Type-2 Surge Arrestors' },
              { label: 'Handover', value: 'Tested Megger Report & Circuit Directory' },
            ],
            materials: [
              { name: 'FRLS Insulated Copper Cabling', description: 'Fire-retardant low-smoke conductors for concealed conduits.' },
              { name: 'Modular Switchgear & Metal-Clad DBs', description: 'Phase-segregated distribution boards and tactile plate finishes.' },
              { name: 'Flicker-Free Architectural Drivers', description: 'High-PF constant-current LED power supplies.' },
            ],
            relatedProjects: [...corpProj, ...resProj].slice(0, 2),
            timeline: '2 – 6 Weeks',
            priceIndicator: 'Certified MEP Renovation',
            order: 28,
            isFeatured: true,
          }),
        ]
      : []),
  ];
}
