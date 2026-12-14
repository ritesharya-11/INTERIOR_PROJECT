/**
 * Elevated luxury architectural copy for Prikshita Interiors (`home` page only).
 * Upgrades legacy seeded copy automatically while preserving custom CMS edits
 * and leaving all non-home pages untouched.
 */

const LEGACY_TEXT_REPLACEMENTS = new Map([
  // About Intro
  ['ABOUT US', 'ABOUT PRIKSHITA'],
  ['about prikshita', 'ABOUT PRIKSHITA'],
  ['About Prikshita', 'ABOUT PRIKSHITA'],
  ['DESIGN WITH INTENTION', 'DESIGNED WITH PURPOSE. DEFINED BY EXCELLENCE.'],
  ['DESIGNED FOR HOW YOU LIVE AND WORK', 'DESIGNED WITH PURPOSE. DEFINED BY EXCELLENCE.'],
  ['spaces shaped with purpose', 'DESIGNED WITH PURPOSE. DEFINED BY EXCELLENCE.'],
  ['Spaces shaped with purpose', 'DESIGNED WITH PURPOSE. DEFINED BY EXCELLENCE.'],
  ['INTENTION', 'EXCELLENCE'],
  ['WORK', 'EXCELLENCE'],
  ['purpose', 'EXCELLENCE'],
  [
    'At Prikshita Interiors, we believe interior architecture is not only about how a space looks — it is about how effortlessly it performs and makes you feel. We approach every residential, industrial, and commercial commission as a layered composition of light, material honesty, and enduring craft.',
    'At Prikshita Interiors, we believe every space tells a story. Across residences, corporate headquarters, and industrial facilities, our studio pairs spatial clarity with honest materials to create interiors that feel effortless and endure with grace.',
  ],
  [
    'Prikshita Interiors designs and delivers thoughtful spaces across residential, corporate, and industrial environments. From initial planning to final handover, we focus on practical layouts, quality materials, and timeless design.',
    'At Prikshita Interiors, we believe every space tells a story. Across residences, corporate headquarters, and industrial facilities, our studio pairs spatial clarity with honest materials to create interiors that feel effortless and endure with grace.',
  ],
  [
    'prikshita interiors crafts functional, refined environments across corporate, industrial, and residential spaces. from initial spatial planning to final handover, every detail balances clarity, durability, and understated elegance.',
    'At Prikshita Interiors, we believe every space tells a story. Across residences, corporate headquarters, and industrial facilities, our studio pairs spatial clarity with honest materials to create interiors that feel effortless and endure with grace.',
  ],
  [
    'Prikshita interiors crafts functional, refined environments across corporate, industrial, and residential spaces. From initial spatial planning to final handover, every detail balances clarity, durability, and understated elegance.',
    'At Prikshita Interiors, we believe every space tells a story. Across residences, corporate headquarters, and industrial facilities, our studio pairs spatial clarity with honest materials to create interiors that feel effortless and endure with grace.',
  ],
  ['LEARN MORE', 'OUR STORY'],
  ['About Our Studio', 'OUR STORY'],
  ['discover our studio', 'OUR STORY'],
  ['Discover our studio', 'OUR STORY'],

  // Service Category Showcases
  ['01 / RESIDENTIAL PRACTICE', '01 / RESIDENTIAL INTERIORS'],
  ['01 / residential interiors', '01 / RESIDENTIAL INTERIORS'],
  ['01 / Residential interiors', '01 / RESIDENTIAL INTERIORS'],
  ['HOME INTERIOR', 'RESIDENTIAL INTERIORS'],
  ['HOME INTERIORS', 'RESIDENTIAL INTERIORS'],
  ['home interiors', 'RESIDENTIAL INTERIORS'],
  ['Home interiors', 'RESIDENTIAL INTERIORS'],
  ['INTERIOR', 'INTERIORS'],
  ['interiors', 'INTERIORS'],
  [
    'Sanctuaries of warmth and quiet poise — from monolithic travertine kitchens and sculptural living salons to custom walk-in wardrobes and turnkey villa builds.',
    'Serene living rooms, private suites, and modular kitchens shaped around personal comfort and quiet luxury.',
  ],
  [
    'Personalized living rooms, bedrooms, modular kitchens, and complete home interiors built for comfort and lasting elegance.',
    'Serene living rooms, private suites, and modular kitchens shaped around personal comfort and quiet luxury.',
  ],
  [
    'tailored living rooms, serene bedrooms, and modular kitchens designed for everyday warmth.',
    'Serene living rooms, private suites, and modular kitchens shaped around personal comfort and quiet luxury.',
  ],
  [
    'Tailored living rooms, serene bedrooms, and modular kitchens designed for everyday warmth.',
    'Serene living rooms, private suites, and modular kitchens shaped around personal comfort and quiet luxury.',
  ],
  ['EXPLORE HOME INTERIORS', 'EXPLORE HOME INTERIORS'],
  ['Explore Home Services', 'EXPLORE HOME INTERIORS'],
  ['view home services', 'EXPLORE HOME INTERIORS'],
  ['View home services', 'EXPLORE HOME INTERIORS'],

  ['02 / INDUSTRIAL PRACTICE', '02 / INDUSTRIAL INTERIORS'],
  ['02 / industrial interiors', '02 / INDUSTRIAL INTERIORS'],
  ['02 / Industrial interiors', '02 / INDUSTRIAL INTERIORS'],
  ['INDUSTRIAL INTERIOR', 'INDUSTRIAL INTERIORS'],
  ['industrial interiors', 'INDUSTRIAL INTERIORS'],
  ['Industrial interiors', 'INDUSTRIAL INTERIORS'],
  ['INDUSTRIAL', 'INTERIORS'],
  [
    'Precision-engineered factory interiors, heavy-duty PU & epoxy flooring, ergonomic workstations, acoustic steel-glass partitions, high-bay storage, and task-calibrated lighting.',
    'High-efficiency factory offices, warehouses, and production facilities engineered for safety, clarity, and workflow.',
  ],
  [
    'Practical factory interiors, warehouses, heavy-duty flooring, workstations, and lighting designed for safety and efficiency.',
    'High-efficiency factory offices, warehouses, and production facilities engineered for safety, clarity, and workflow.',
  ],
  [
    'high-efficiency factory offices, warehouses, and production bays built for safety and flow.',
    'High-efficiency factory offices, warehouses, and production facilities engineered for safety, clarity, and workflow.',
  ],
  [
    'High-efficiency factory offices, warehouses, and production bays built for safety and flow.',
    'High-efficiency factory offices, warehouses, and production facilities engineered for safety, clarity, and workflow.',
  ],
  ['EXPLORE INDUSTRIAL SOLUTIONS', 'EXPLORE INDUSTRIAL INTERIORS'],
  ['Explore Industrial Services', 'EXPLORE INDUSTRIAL INTERIORS'],
  ['view industrial services', 'EXPLORE INDUSTRIAL INTERIORS'],
  ['View industrial services', 'EXPLORE INDUSTRIAL INTERIORS'],

  ['03 / COMMERCIAL PRACTICE', '03 / CORPORATE INTERIORS'],
  ['03 / corporate interiors', '03 / CORPORATE INTERIORS'],
  ['03 / Corporate interiors', '03 / CORPORATE INTERIORS'],
  ['COMMERCIAL INTERIOR', 'CORPORATE INTERIORS'],
  ['corporate interiors', 'CORPORATE INTERIORS'],
  ['Corporate interiors', 'CORPORATE INTERIORS'],
  ['COMMERCIAL', 'INTERIORS'],
  [
    'Architectural distinction for corporate offices, flagship showrooms, boutique hotels, fine-dining restaurants, and calming healthcare spaces.',
    'Executive cabins, collaborative studios, and welcoming reception lobbies that reflect your brand’s stature.',
  ],
  [
    'Modern offices, reception areas, boardrooms, and commercial spaces tailored for productivity and a strong brand impression.',
    'Executive cabins, collaborative studios, and welcoming reception lobbies that reflect your brand’s stature.',
  ],
  [
    'thoughtful offices, executive suites, and reception lobbies that elevate team focus.',
    'Executive cabins, collaborative studios, and welcoming reception lobbies that reflect your brand’s stature.',
  ],
  [
    'Thoughtful offices, executive suites, and reception lobbies that elevate team focus.',
    'Executive cabins, collaborative studios, and welcoming reception lobbies that reflect your brand’s stature.',
  ],
  ['EXPLORE COMMERCIAL SPACES', 'EXPLORE CORPORATE INTERIORS'],
  ['Explore Corporate Services', 'EXPLORE CORPORATE INTERIORS'],
  ['view corporate services', 'EXPLORE CORPORATE INTERIORS'],
  ['View corporate services', 'EXPLORE CORPORATE INTERIORS'],

  // Featured Projects
  ['PROJECTS', 'SELECTED PORTFOLIO'],
  ['FEATURED PROJECTS', 'SELECTED PORTFOLIO'],
  ['selected works', 'SELECTED PORTFOLIO'],
  ['Selected works', 'SELECTED PORTFOLIO'],
  ['IMPRESSIONS THAT ENDURE', 'ARCHITECTURE THAT INSPIRES. INTERIORS THAT ENDURE.'],
  ['OUR RECENT WORK', 'ARCHITECTURE THAT INSPIRES. INTERIORS THAT ENDURE.'],
  ['crafted spaces that perform', 'ARCHITECTURE THAT INSPIRES. INTERIORS THAT ENDURE.'],
  ['Crafted spaces that perform', 'ARCHITECTURE THAT INSPIRES. INTERIORS THAT ENDURE.'],
  ['perform', 'ENDURE'],
  [
    'Selected works across private residences, precision plants, and commercial headquarters.',
    'A curated archive of realized corporate workplaces, precision facilities, and private homes.',
  ],
  [
    'Explore completed and ongoing projects across corporate offices, industrial facilities, and private residences.',
    'A curated archive of realized corporate workplaces, precision facilities, and private homes.',
  ],
  [
    'Explore featured interior projects across corporate offices, industrial facilities, and private residences.',
    'A curated archive of realized corporate workplaces, precision facilities, and private homes.',
  ],
  [
    'a curated look at corporate workplaces, industrial facilities, and private residences delivered by our team.',
    'A curated archive of realized corporate workplaces, precision facilities, and private homes.',
  ],
  [
    'A curated look at corporate workplaces, industrial facilities, and private residences delivered by our team.',
    'A curated archive of realized corporate workplaces, precision facilities, and private homes.',
  ],
  ['view all projects', 'VIEW ALL PROJECTS'],
  ['View all projects', 'VIEW ALL PROJECTS'],

  // Services Overview (Our Expertise)
  ['CAPABILITIES', 'OUR EXPERTISE'],
  ['our expertise', 'OUR EXPERTISE'],
  ['Our expertise', 'OUR EXPERTISE'],
  ['DESIGN THAT RESONATES', 'THOUGHTFUL DESIGN. TIMELESS SPACES.'],
  ['WHAT WE DO', 'THOUGHTFUL DESIGN. TIMELESS SPACES.'],
  ['end-to-end interior craft', 'THOUGHTFUL DESIGN. TIMELESS SPACES.'],
  ['End-to-end interior craft', 'THOUGHTFUL DESIGN. TIMELESS SPACES.'],
  ['RESONATES', 'TIMELESS'],
  ['DO', 'TIMELESS'],
  ['craft', 'TIMELESS'],
  [
    'We offer more than aesthetics — we orchestrate clarity, material longevity, engineering rigor, and turnkey delivery.',
    'From spatial strategy to turnkey execution, every discipline is unified under one roof.',
  ],
  [
    'Complete interior design and execution tailored to residential, corporate, and industrial spaces.',
    'From spatial strategy to turnkey execution, every discipline is unified under one roof.',
  ],
  [
    'integrated spatial design, material specification, and disciplined site execution under one roof.',
    'From spatial strategy to turnkey execution, every discipline is unified under one roof.',
  ],
  [
    'Integrated spatial design, material specification, and disciplined site execution under one roof.',
    'From spatial strategy to turnkey execution, every discipline is unified under one roof.',
  ],
  ['GET IN TOUCH', 'SCHEDULE A CONSULTATION'],
  ['Book a Consultation', 'SCHEDULE A CONSULTATION'],
  ['book a consultation', 'SCHEDULE A CONSULTATION'],
  ['Book a consultation', 'SCHEDULE A CONSULTATION'],
  [
    'Comprehensive architectural execution tailored for calm, precision, and enduring value.',
    'Guided by architectural rigor, transparent execution, and enduring craft.',
  ],
  [
    'End-to-end design, space planning, and turnkey delivery handled by one dedicated team.',
    'Guided by architectural rigor, transparent execution, and enduring craft.',
  ],
  [
    'single-point coordination from concept drawings to turnkey handover.',
    'Guided by architectural rigor, transparent execution, and enduring craft.',
  ],
  [
    'Single-point coordination from concept drawings to turnkey handover.',
    'Guided by architectural rigor, transparent execution, and enduring craft.',
  ],
  ['residential interiors', 'RESIDENTIAL INTERIORS'],
  ['Residential interiors', 'RESIDENTIAL INTERIORS'],
  ['Bespoke living rooms, bedrooms, modular kitchens, pooja rooms & complete turnkey homes.', 'Custom homes, living salons, bedrooms, and bespoke modular kitchens tailored to your lifestyle.'],
  ['Custom living spaces, bedrooms, modular kitchens, and turnkey home interiors.', 'Custom homes, living salons, bedrooms, and bespoke modular kitchens tailored to your lifestyle.'],
  ['living rooms, master suites, modular kitchens, and complete home fit-outs.', 'Custom homes, living salons, bedrooms, and bespoke modular kitchens tailored to your lifestyle.'],
  ['Living rooms, master suites, modular kitchens, and complete home fit-outs.', 'Custom homes, living salons, bedrooms, and bespoke modular kitchens tailored to your lifestyle.'],
  ['Residential Turnkey', 'Private Living'],
  ['Home Design', 'Private Living'],
  ['home living', 'Private Living'],
  ['Home living', 'Private Living'],
  ['Factory offices, manufacturing units, warehouses, control rooms, QC labs & canteens.', 'Production floors, warehouses, control rooms, and resilient layouts built for operational flow.'],
  ['Factory offices, warehouses, manufacturing areas, and functional industrial layouts.', 'Production floors, warehouses, control rooms, and resilient layouts built for operational flow.'],
  ['manufacturing floors, warehouses, control rooms, and ergonomic work bays.', 'Production floors, warehouses, control rooms, and resilient layouts built for operational flow.'],
  ['Manufacturing floors, warehouses, control rooms, and ergonomic work bays.', 'Production floors, warehouses, control rooms, and resilient layouts built for operational flow.'],
  ['Engineering & Fit-Out', 'Facility Planning'],
  ['Facility Fit-Out', 'Facility Planning'],
  ['facility design', 'Facility Planning'],
  ['Facility design', 'Facility Planning'],
  ['Corporate offices, CEO cabins, boardrooms, workstations, co-working & cafeterias.', 'Executive suites, boardrooms, open workstations, and hospitality-grade reception lobbies.'],
  ['Modern offices, reception lobbies, meeting rooms, and productive work environments.', 'Executive suites, boardrooms, open workstations, and hospitality-grade reception lobbies.'],
  ['executive offices, boardrooms, collaborative zones, and reception foyers.', 'Executive suites, boardrooms, open workstations, and hospitality-grade reception lobbies.'],
  ['Executive offices, boardrooms, collaborative zones, and reception foyers.', 'Executive suites, boardrooms, open workstations, and hospitality-grade reception lobbies.'],
  ['Workplace & Hospitality', 'Workplace Design'],
  ['workplace studio', 'Workplace Design'],
  ['Workplace studio', 'Workplace Design'],
  ['TURNKEY SUPERVISION', 'TURNKEY EXECUTION'],
  ['turnkey delivery', 'TURNKEY EXECUTION'],
  ['Turnkey delivery', 'TURNKEY EXECUTION'],
  ['Single-point procurement, MEP coordination, site craftsmanship & handover.', 'Material curation, MEP engineering, site supervision, and seamless project handover.'],
  ['Space planning, material sourcing, site supervision, and timely project handover.', 'Material curation, MEP engineering, site supervision, and seamless project handover.'],
  ['material sourcing, mep coordination, site supervision, and quality handover.', 'Material curation, MEP engineering, site supervision, and seamless project handover.'],
  ['Material sourcing, MEP coordination, site supervision, and quality handover.', 'Material curation, MEP engineering, site supervision, and seamless project handover.'],
  ['Project Delivery', 'End-to-End Delivery'],
  ['site execution', 'End-to-End Delivery'],
  ['Site execution', 'End-to-End Delivery'],

  // Why Choose Us
  ['THE PRIKSHITA STANDARD', 'THE PRIKSHITA PROMISE'],
  ['WHY CHOOSE US', 'WHY DISCERNING CLIENTS TRUST US'],
  ['why prikshita', 'THE PRIKSHITA PROMISE'],
  ['Why Prikshita', 'THE PRIKSHITA PROMISE'],
  ['BUILT ON QUALITY AND TRUST', 'WHY DISCERNING CLIENTS TRUST US'],
  ['clarity in every detail', 'WHY DISCERNING CLIENTS TRUST US'],
  ['Clarity in every detail', 'WHY DISCERNING CLIENTS TRUST US'],
  ['CHOOSE', 'TRUST'],
  ['detail', 'TRUST'],
  [
    'Every commission is governed by architectural rigor, transparent milestones, and material integrity.',
    'Every space tells a story—ours is built on clarity, craftsmanship, and accountability.',
  ],
  [
    'We combine clear communication, dependable materials, and organized execution on every project.',
    'Every space tells a story—ours is built on clarity, craftsmanship, and accountability.',
  ],
  [
    'structured planning, honest materials, and dependable execution across every project.',
    'Every space tells a story—ours is built on clarity, craftsmanship, and accountability.',
  ],
  [
    'Structured planning, honest materials, and dependable execution across every project.',
    'Every space tells a story—ours is built on clarity, craftsmanship, and accountability.',
  ],
  ['Bespoke Material Curation', 'Curated Materiality'],
  ['Quality Materials', 'Curated Materiality'],
  ['curated materials', 'Curated Materiality'],
  ['Curated materials', 'Curated Materiality'],
  ['Direct sourcing of Italian travertine, FSC timbers, German hardware, and industrial-grade polymers.', 'Handpicked natural stone, seasoned timber, and architectural hardware chosen for lasting beauty.'],
  ['Carefully selected finishes, hardware, and durable materials suited to each space.', 'Handpicked natural stone, seasoned timber, and architectural hardware chosen for lasting beauty.'],
  ['verified finishes, timber, stone, and hardware selected for long-term performance.', 'Handpicked natural stone, seasoned timber, and architectural hardware chosen for lasting beauty.'],
  ['Verified finishes, timber, stone, and hardware selected for long-term performance.', 'Handpicked natural stone, seasoned timber, and architectural hardware chosen for lasting beauty.'],
  ['In-House Engineering & MEP', 'Unified Engineering'],
  ['Integrated Planning', 'Unified Engineering'],
  ['unified planning', 'Unified Engineering'],
  ['Unified planning', 'Unified Engineering'],
  ['Dedicated civil, electrical, HVAC, lighting, and industrial flooring specialists under one roof.', 'Interior design, lighting, electrical, and civil planning coordinated seamlessly by one team.'],
  ['Space planning, lighting, electrical, and civil coordination handled by one team.', 'Interior design, lighting, electrical, and civil planning coordinated seamlessly by one team.'],
  ['interior layout, lighting, electrical, and civil works aligned by one team.', 'Interior design, lighting, electrical, and civil planning coordinated seamlessly by one team.'],
  ['Interior layout, lighting, electrical, and civil works aligned by one team.', 'Interior design, lighting, electrical, and civil planning coordinated seamlessly by one team.'],
  ['Fixed-Timeline Turnkey Delivery', 'Transparent Milestones'],
  ['Clear Timelines', 'Transparent Milestones'],
  ['predictable timelines', 'Transparent Milestones'],
  ['Predictable timelines', 'Transparent Milestones'],
  ['Milestone-tracked execution schedules with weekly photographic audits and transparent BOQs.', 'Clear schedules, structured budgets, and attentive progress updates from brief to completion.'],
  ['Structured schedules, regular progress updates, and transparent project budgets.', 'Clear schedules, structured budgets, and attentive progress updates from brief to completion.'],
  ['milestone-driven schedules with clear budgets and regular site updates.', 'Clear schedules, structured budgets, and attentive progress updates from brief to completion.'],
  ['Milestone-driven schedules with clear budgets and regular site updates.', 'Clear schedules, structured budgets, and attentive progress updates from brief to completion.'],
  ['10-Year Craftsmanship Assurance', 'Precision Execution'],
  ['Dedicated Supervision', 'Precision Execution'],
  ['on-site precision', 'Precision Execution'],
  ['On-site precision', 'Precision Execution'],
  ['Long-term structural joinery warranty and dedicated post-handover maintenance support.', 'Dedicated site supervision ensuring every joint, finish, and proportion meets studio standards.'],
  ['Consistent on-site quality checks from initial execution through final handover.', 'Dedicated site supervision ensuring every joint, finish, and proportion meets studio standards.'],
  ['continuous supervision from initial framing through final finishing.', 'Dedicated site supervision ensuring every joint, finish, and proportion meets studio standards.'],
  ['Continuous supervision from initial framing through final finishing.', 'Dedicated site supervision ensuring every joint, finish, and proportion meets studio standards.'],

  // Working Process
  ['METHODOLOGY', 'OUR PROCESS'],
  ['our process', 'OUR PROCESS'],
  ['Our process', 'OUR PROCESS'],
  ['OUR WORKING PROCESS', 'FROM VISION TO HANDOVER'],
  ['HOW WE WORK', 'FROM VISION TO HANDOVER'],
  ['from brief to handover', 'FROM VISION TO HANDOVER'],
  ['From brief to handover', 'FROM VISION TO HANDOVER'],
  ['PROCESS', 'HANDOVER'],
  ['handover', 'HANDOVER'],
  [
    'From initial spatial discovery to final architectural styling, our four-phase methodology ensures clarity.',
    'A disciplined four-stage approach that keeps design effortless and delivery predictable.',
  ],
  [
    'A simple four-step approach from initial consultation to final handover.',
    'A disciplined four-stage approach that keeps design effortless and delivery predictable.',
  ],
  [
    'a transparent four-stage workflow designed to keep every decision simple.',
    'A disciplined four-stage approach that keeps design effortless and delivery predictable.',
  ],
  [
    'A transparent four-stage workflow designed to keep every decision simple.',
    'A disciplined four-stage approach that keeps design effortless and delivery predictable.',
  ],
  ['Discovery & Spatial Audit', 'Discovery & Brief'],
  ['Consultation & Site Review', 'Discovery & Brief'],
  ['discovery & site brief', 'Discovery & Brief'],
  ['Discovery & site brief', 'Discovery & Brief'],
  ['Week 1 – 2', 'Stage 01'],
  ['Step 1', 'Stage 01'],
  ['stage 1', 'Stage 01'],
  ['Stage 1', 'Stage 01'],
  ['Site measurement, structural/MEP feasibility, lifestyle or workflow mapping, and budget framing.', 'Listening to your vision, evaluating site dimensions, and defining scope and budget.'],
  ['Understanding your requirements, site measurements, and project budget.', 'Listening to your vision, evaluating site dimensions, and defining scope and budget.'],
  ['understanding your spatial goals, site dimensions, and practical budget.', 'Listening to your vision, evaluating site dimensions, and defining scope and budget.'],
  ['Understanding your spatial goals, site dimensions, and practical budget.', 'Listening to your vision, evaluating site dimensions, and defining scope and budget.'],
  ['Concept & 3D Visualization', 'Design & 3D Visualization'],
  ['Design & 3D Concepts', 'Design & 3D Visualization'],
  ['concept & 3d visuals', 'Design & 3D Visualization'],
  ['Concept & 3D visuals', 'Design & 3D Visualization'],
  ['Week 3 – 5', 'Stage 02'],
  ['Step 2', 'Stage 02'],
  ['stage 2', 'Stage 02'],
  ['Stage 2', 'Stage 02'],
  ['Moodboards, tactile material samples, photorealistic 3D renders, and lighting simulations.', 'Translating concepts into refined layouts, material palettes, and realistic 3D views.'],
  ['Space layouts, material selection, and clear 3D visuals for your approval.', 'Translating concepts into refined layouts, material palettes, and realistic 3D views.'],
  ['translating ideas into clear layouts, finish boards, and 3d previews.', 'Translating concepts into refined layouts, material palettes, and realistic 3D views.'],
  ['Translating ideas into clear layouts, finish boards, and 3D previews.', 'Translating concepts into refined layouts, material palettes, and realistic 3D views.'],
  ['Technical GFC & Fabrication', 'Technical Fit-Out'],
  ['Execution & Fit-Out', 'Technical Fit-Out'],
  ['execution & fit-out', 'Technical Fit-Out'],
  ['Execution & fit-out', 'Technical Fit-Out'],
  ['Week 6 – 14', 'Stage 03'],
  ['Step 3', 'Stage 03'],
  ['stage 3', 'Stage 03'],
  ['Stage 3', 'Stage 03'],
  ['Good-for-Construction drawings, factory millwork, flooring systems, and MEP execution.', 'Coordinated fabrication, MEP integration, and skilled site craftsmanship.'],
  ['Coordinated site work, fabrication, and quality checks at every stage.', 'Coordinated fabrication, MEP integration, and skilled site craftsmanship.'],
  ['coordinated fabrication, mep integration, and disciplined site craft.', 'Coordinated fabrication, MEP integration, and skilled site craftsmanship.'],
  ['Coordinated fabrication, MEP integration, and disciplined site craft.', 'Coordinated fabrication, MEP integration, and skilled site craftsmanship.'],
  ['Final Handover', 'Styling & Handover'],
  ['inspection & handover', 'Styling & Handover'],
  ['Inspection & handover', 'Styling & Handover'],
  ['Final 2 Weeks', 'Stage 04'],
  ['Step 4', 'Stage 04'],
  ['stage 4', 'Stage 04'],
  ['Stage 4', 'Stage 04'],
  ['Quality snags, FF&E installation, art curation, and final key handover with documentation.', 'Detailed quality review, finishing touches, and a ready-to-live-in handover.'],
  ['Finishing touches, final inspection, and ready-to-use project delivery.', 'Detailed quality review, finishing touches, and a ready-to-live-in handover.'],
  ['thorough quality checks, final styling, and ready-to-occupy delivery.', 'Detailed quality review, finishing touches, and a ready-to-live-in handover.'],
  ['Thorough quality checks, final styling, and ready-to-occupy delivery.', 'Detailed quality review, finishing touches, and a ready-to-live-in handover.'],

  // Testimonials & Client Logos
  ['CLIENT VOICES', 'CLIENT PERSPECTIVES'],
  ['CLIENT FEEDBACK', 'CLIENT PERSPECTIVES'],
  ['client perspectives', 'CLIENT PERSPECTIVES'],
  ['Client perspectives', 'CLIENT PERSPECTIVES'],
  ['TRUSTED BY DISCERNING CLIENTS', 'WORDS FROM OUR CLIENTS'],
  ['WHAT OUR CLIENTS SAY', 'WORDS FROM OUR CLIENTS'],
  ['trusted across sectors', 'WORDS FROM OUR CLIENTS'],
  ['Trusted across sectors', 'WORDS FROM OUR CLIENTS'],
  ['DISCERNING', 'CLIENTS'],
  ['sectors', 'CLIENTS'],
  ['Perspectives from homeowners, industrial directors, and commercial leaders.', 'Reflections from homeowners, corporate executives, and industrial leaders we have partnered with.'],
  ['Words from clients across corporate, industrial, and residential projects.', 'Reflections from homeowners, corporate executives, and industrial leaders we have partnered with.'],
  ['feedback from corporate leaders, plant directors, and homeowners.', 'Reflections from homeowners, corporate executives, and industrial leaders we have partnered with.'],
  ['Feedback from corporate leaders, plant directors, and homeowners.', 'Reflections from homeowners, corporate executives, and industrial leaders we have partnered with.'],
  ['PARTNERS & PATRONS', 'TRUSTED PARTNERSHIPS'],
  ['OUR CLIENTS', 'TRUSTED PARTNERSHIPS'],
  ['clientele', 'TRUSTED PARTNERSHIPS'],
  ['Clientele', 'TRUSTED PARTNERSHIPS'],
  ['ORGANIZATIONS WE HAVE WORKED WITH', 'ORGANIZATIONS WE HAVE SHAPED SPACES FOR'],
  ['organizations we have partnered with', 'ORGANIZATIONS WE HAVE SHAPED SPACES FOR'],
  ['Organizations we have partnered with', 'ORGANIZATIONS WE HAVE SHAPED SPACES FOR'],

  // Gallery
  ['GALLERY', 'VISUAL MONOGRAPH'],
  ['visual index', 'VISUAL MONOGRAPH'],
  ['Visual index', 'VISUAL MONOGRAPH'],
  ['NOTES FROM THE STUDIO', 'INSIDE OUR COMPLETED SPACES'],
  ['SPACES WE HAVE CRAFTED', 'INSIDE OUR COMPLETED SPACES'],
  ['inside our completed spaces', 'INSIDE OUR COMPLETED SPACES'],
  ['Inside our completed spaces', 'INSIDE OUR COMPLETED SPACES'],
  ['STUDIO', 'SPACES'],
  ['CRAFTED', 'SPACES'],
  ['spaces', 'SPACES'],
  ['A curated visual index of light, stone, timber, and structural craft across our practices.', 'Studies in proportion, natural light, and material craft across our completed works.'],
  ['A closer look at our finishes, layouts, and completed interior environments.', 'Studies in proportion, natural light, and material craft across our completed works.'],
  ['details of light, texture, and layout across recent projects.', 'Studies in proportion, natural light, and material craft across our completed works.'],
  ['Details of light, texture, and layout across recent projects.', 'Studies in proportion, natural light, and material craft across our completed works.'],
  ['VIEW FULL GALLERY', 'EXPLORE FULL GALLERY'],
  ['View Full Gallery', 'EXPLORE FULL GALLERY'],
  ['view full gallery', 'EXPLORE FULL GALLERY'],
  ['View full gallery', 'EXPLORE FULL GALLERY'],

  // Contact CTA
  ['CONTACT US', 'PRIVATE CONSULTATION'],
  ['GET IN TOUCH', 'PRIVATE CONSULTATION'],
  ['get in touch', 'PRIVATE CONSULTATION'],
  ['Get in touch', 'PRIVATE CONSULTATION'],
  ["LET'S BEGIN A CONVERSATION", "LET'S SHAPE YOUR NEXT SPACE"],
  ['START YOUR PROJECT', "LET'S SHAPE YOUR NEXT SPACE"],
  ['begin your project', "LET'S SHAPE YOUR NEXT SPACE"],
  ['Begin your project', "LET'S SHAPE YOUR NEXT SPACE"],
  ['CONVERSATION', 'SPACE'],
  ['PROJECT', 'SPACE'],
  ['project', 'SPACE'],
  [
    'Tell us more about your residence, industrial facility, or commercial space. Our principal team will guide you from concept to completion with care and precision.',
    'Share your vision for a corporate office, industrial facility, or private residence. Our studio team will guide you from concept to completion.',
  ],
  [
    'Planning a corporate, industrial, or residential interior? Share your requirements with our team for a consultation.',
    'Share your vision for a corporate office, industrial facility, or private residence. Our studio team will guide you from concept to completion.',
  ],
  [
    'share your space requirements with our team for a tailored consultation.',
    'Share your vision for a corporate office, industrial facility, or private residence. Our studio team will guide you from concept to completion.',
  ],
  [
    'Share your space requirements with our team for a tailored consultation.',
    'Share your vision for a corporate office, industrial facility, or private residence. Our studio team will guide you from concept to completion.',
  ],
  ['SEND REQUEST', 'REQUEST CONSULTATION'],
  ['Send Enquiry', 'REQUEST CONSULTATION'],
  ['send enquiry', 'REQUEST CONSULTATION'],
  ['Send enquiry', 'REQUEST CONSULTATION'],
]);

function upgradeValue(val, key = '') {
  if (typeof val === 'string') {
    if (key === 'eyebrow' && val === 'WHY CHOOSE US') return 'THE PRIKSHITA PROMISE';
    if (key === 'eyebrow' && val === 'GET IN TOUCH') return 'PRIVATE CONSULTATION';
    return LEGACY_TEXT_REPLACEMENTS.get(val) ?? val;
  }
  if (Array.isArray(val)) {
    return val.map((item) => upgradeValue(item));
  }
  if (val && typeof val === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      if (k === 'link' || k === 'ctaLink' || k === 'image' || k === 'imageUrl' || k === 'url') {
        out[k] = v;
      } else {
        out[k] = upgradeValue(v, k);
      }
    }
    return out;
  }
  return val;
}

/**
 * Upgrades legacy home-page section copy to refined Prikshita Interiors brand copy,
 * while leaving custom CMS edits and all non-home pages untouched.
 */
export function resolveHomeSectionContent(section = {}, pageSlug = '') {
  const content = section?.content || {};
  if (pageSlug !== 'home') return content;
  return upgradeValue(content);
}
