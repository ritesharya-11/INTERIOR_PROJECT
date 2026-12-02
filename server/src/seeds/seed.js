import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
import connectDB from '../config/db.js';
import Admin from '../models/Admin.js';
import WebsiteSettings from '../models/WebsiteSettings.js';
import NavigationMenu from '../models/NavigationMenu.js';
import SEOSettings from '../models/SEOSettings.js';
import ServiceCategory from '../models/ServiceCategory.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Gallery from '../models/Gallery.js';
import Testimonial from '../models/Testimonial.js';
import TeamMember from '../models/TeamMember.js';
import Page from '../models/Page.js';
import PageSection from '../models/PageSection.js';

const MEDIA = {
  hero: '/uploads/seed/hero-luxury-living.jpg',
  heroSwiperCorporates: '/uploads/seed/hero-swiper-corporates.jpg',
  heroSwiperIndustrial: '/uploads/seed/hero-swiper-industrial.jpg',
  heroSwiperResidential: '/uploads/seed/hero-swiper-residential.jpg',
  aboutBedroom: '/uploads/seed/about-sanctuary-bedroom.jpg',
  homeDining: '/uploads/seed/home-kitchen-dining.jpg',
  industrial: '/uploads/seed/industrial-facility-interior.jpg',
  commercial: '/uploads/seed/commercial-hospitality-office.jpg',
  materials: '/uploads/seed/studio-materials-gallery.jpg',
  logoEmblem: '/uploads/brand/prikshita-emblem-badge.png',
  logoHorizontal: '/uploads/brand/prikshita-logo-horizontal.png',
  logoFull: '/uploads/brand/prikshita-logo-full.jpg',
  logoCard: '/uploads/brand/prikshita-logo-card.jpg',
  favicon: '/uploads/brand/prikshita-favicon.png',
};

const seed = async () => {
  await connectDB();

  // 1. Seed Super Admin & Editor
  const adminEmail = process.env.ADMIN_SEED_EMAIL || 'admin@prikshitainteriors.com';
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || 'Admin@123456';

  let superAdmin = await Admin.findOne({ email: adminEmail });
  if (!superAdmin) {
    superAdmin = await Admin.create({
      name: 'Prikshita Principal',
      email: adminEmail,
      password: adminPassword,
      role: 'super_admin',
      isActive: true,
    });
  }

  const editorEmail = 'editor@prikshitainteriors.com';
  if (!(await Admin.findOne({ email: editorEmail }))) {
    await Admin.create({
      name: 'Studio Content Editor',
      email: editorEmail,
      password: 'Editor@123456',
      role: 'editor',
      isActive: true,
    });
  }

  // 2. Global Website Settings
  await WebsiteSettings.findOneAndUpdate(
    { key: 'global' },
    {
      $set: {
        key: 'global',
        brandName: 'Prikshita Interiors',
        tagline: 'Curating Unique, Luxury Experiences',
        logo: MEDIA.logoHorizontal,
        logoLight: MEDIA.logoHorizontal,
        logoFull: MEDIA.logoCard,
        favicon: MEDIA.favicon,
        primaryColor: '#1E1B18',
        secondaryColor: '#B8924A',
        accentColor: '#C9A45C',
        backgroundColor: '#FAF8F5',
        surfaceColor: '#EFE9E1',
        textColor: '#1E1B18',
        headingFont: 'Cormorant Garamond',
        accentFont: 'Playfair Display',
        bodyFont: 'Plus Jakarta Sans',
        headerCta: {
          label: '',
          url: '/contact',
          isVisible: false,
        },
        footerDescription:
          'Prikshita Interiors is a full-spectrum architectural & interior design studio crafting bespoke Home, Industrial, and Commercial environments defined by material honesty and timeless poise.',
        copyrightText: '© 2026 Prikshita Interiors. All rights reserved.',
        marqueeText: 'GET IN TOUCH',
        contactInfo: {
          companyName: 'Prikshita Interiors Pvt. Ltd.',
          addresses: [
            {
              label: 'Design Studio',
              line1: '1st Floor, D 159, D Block',
              line2: 'Sector 7, Noida',
              city: 'Uttar Pradesh 201301',
            },
          ],
          phones: [
            { label: 'Studio Desk', number: '+91 98110 45210' },
            { label: 'Turnkey Projects', number: '+91 124 418 9200' },
          ],
          emails: [
            { label: 'General & Consultations', email: 'hello@prikshitainteriors.com' },
            { label: 'Industrial & Commercial', email: 'projects@prikshitainteriors.com' },
          ],
          whatsappNumber: '+919811045210',
          businessHours: 'Mon – Sat: 10:00 AM – 7:00 PM | Sunday by Prior Appointment',
          googleMapsEmbedUrl:
            'https://www.google.com/maps?q=1st+Floor,+D+159,+D+Block,+Sector+7,+Noida,+Uttar+Pradesh+201301&output=embed',
          googleMapsLink:
            'https://maps.google.com/?q=1st+Floor,+D+159,+D+Block,+Sector+7,+Noida,+Uttar+Pradesh+201301',
        },
        socialLinks: {
          instagram: 'https://instagram.com/prikshitainteriors',
          facebook: 'https://facebook.com/prikshitainteriors',
          linkedin: 'https://linkedin.com/company/prikshitainteriors',
          pinterest: 'https://pinterest.com/prikshitainteriors',
          youtube: 'https://youtube.com/@prikshitainteriors',
          behance: 'https://behance.net/prikshitainteriors',
        },
        defaultSeo: {
          metaTitle: 'Prikshita Interiors | Curating Unique, Luxury Experiences',
          metaDescription:
            'Bespoke Home Interiors, High-Performance Industrial Interiors, and Landmark Commercial Spaces by Prikshita Interiors.',
          metaKeywords:
            'Prikshita Interiors, luxury home interior, industrial interior design, commercial interior architecture, turnkey interior studio',
          ogImage: MEDIA.logoFull,
        },
      },
    },
    { upsert: true, new: true }
  );

  // 3. Navigation Menus
  await NavigationMenu.findOneAndUpdate(
    { location: 'header' },
    {
      $set: {
        location: 'header',
        title: 'Main Header Navigation',
        items: [
          { label: 'HOME', url: '/', pageSlug: 'home', order: 0, isVisible: true },
          { label: 'PROJECTS', url: '/projects', pageSlug: 'projects', order: 1, isVisible: true },
          {
            label: 'SERVICES',
            url: '/services',
            pageSlug: 'services',
            order: 2,
            isVisible: true,
            children: [
              { label: 'Corporates', url: '/services/commercial-interior', order: 0, isVisible: true },
              { label: 'Industrial', url: '/services/industrial-interior', order: 1, isVisible: true },
              { label: 'Residential', url: '/services/home-interior', order: 2, isVisible: true },
            ],
          },
          { label: 'GALLERY', url: '/gallery', pageSlug: 'gallery', order: 3, isVisible: true },
          { label: 'CONTACT', url: '/contact', pageSlug: 'contact', order: 4, isVisible: true },
        ],
      },
    },
    { upsert: true }
  );

  await NavigationMenu.findOneAndUpdate(
    { location: 'footer_menu' },
    {
      $set: {
        location: 'footer_menu',
        title: 'MENU',
        items: [
          { label: 'ABOUT US', url: '/about', order: 0, isVisible: true },
          { label: 'PROJECTS', url: '/projects', order: 1, isVisible: true },
          { label: 'SERVICES', url: '/services', order: 2, isVisible: true },
          { label: 'GALLERY', url: '/gallery', order: 3, isVisible: true },
          { label: 'CONTACT', url: '/contact', order: 4, isVisible: true },
        ],
      },
    },
    { upsert: true }
  );

  await NavigationMenu.findOneAndUpdate(
    { location: 'footer_services' },
    {
      $set: {
        location: 'footer_services',
        title: 'PRACTICES',
        items: [
          { label: 'CORPORATES', url: '/services/commercial-interior', order: 0, isVisible: true },
          { label: 'INDUSTRIAL', url: '/services/industrial-interior', order: 1, isVisible: true },
          { label: 'RESIDENTIAL', url: '/services/home-interior', order: 2, isVisible: true },
        ],
      },
    },
    { upsert: true }
  );

  // 4. Service Categories (Home, Industrial, Commercial)
  const categoriesData = [
    {
      name: 'Home Interior',
      slug: 'home-interior',
      tagline: 'Sanctuaries of Warmth, Tactility & Quiet Elegance',
      description:
        'Tailored residential environments spanning bespoke modular kitchens, sculptural living rooms, serene master suites, and full turnkey villas crafted with travertine, oak, and artisanal limewash.',
      bannerImage: MEDIA.homeDining,
      icon: 'home',
      order: 0,
      isPublished: true,
      seo: {
        metaTitle: 'Home Interior Design | Prikshita Interiors',
        metaDescription:
          'Bespoke luxury home interiors, modular kitchens, bedrooms, and turnkey residential transformations.',
      },
    },
    {
      name: 'Industrial Interior',
      slug: 'industrial-interior',
      tagline: 'Precision-Engineered Factory, Production & Logistics Environments',
      description:
        'High-efficiency industrial interiors integrating heavy-duty epoxy & PU flooring, ergonomic workstations, acoustic glass-steel partitions, high-bay storage, and task-calibrated industrial lighting.',
      bannerImage: MEDIA.industrial,
      icon: 'factory',
      order: 1,
      isPublished: true,
      seo: {
        metaTitle: 'Industrial Interior Solutions | Prikshita Interiors',
        metaDescription:
          'Factory interiors, industrial flooring, modular workstations, acoustic partitions, storage systems, and lighting.',
      },
    },
    {
      name: 'Commercial Interior',
      slug: 'commercial-interior',
      tagline: 'Architectural Identity for Workplaces, Hospitality & Retail',
      description:
        'Strategic commercial environments for executive offices, flagship showrooms, boutique hotels, fine-dining restaurants, and modern healthcare spaces built to elevate brand experience.',
      bannerImage: MEDIA.commercial,
      icon: 'building',
      order: 2,
      isPublished: true,
      seo: {
        metaTitle: 'Commercial Interior Architecture | Prikshita Interiors',
        metaDescription:
          'Offices, showrooms, hotels, restaurants, and healthcare interiors engineered for distinction and workflow.',
      },
    },
  ];

  const categoryMap = {};
  for (const cat of categoriesData) {
    const doc = await ServiceCategory.findOneAndUpdate(
      { slug: cat.slug },
      { $set: cat },
      { upsert: true, new: true }
    );
    categoryMap[cat.slug] = doc;
  }

  // 5. Projects (linked to categories so they auto-appear on service category pages)
  const projectsData = [
    {
      title: 'Serra Niche Residence',
      slug: 'serra-niche-residence',
      category: categoryMap['home-interior']._id,
      shortDescription:
        'Mediterranean calm meets sculptural tactility in a sunlit 4,200 sq.ft residence crafted in honed sandstone, white oak, and warm limewash.',
      description:
        'Conceived as a tranquil urban retreat, Serra Niche layers organic plaster curves, monolithic travertine dining surfaces, and bespoke woven lighting to create effortless spatial continuity from dawn to dusk.',
      location: 'DLF Camellias, Gurugram',
      completionDate: 'October 2025',
      clientName: 'Private Family Residence',
      areaSize: '4,200 sq.ft',
      mainImage: MEDIA.homeDining,
      gallery: [
        { url: MEDIA.homeDining, caption: 'Travertine Dining & Woven Chandelier' },
        { url: MEDIA.hero, caption: 'Sculpted Limewash Living Salon' },
        { url: MEDIA.aboutBedroom, caption: 'Curved Oak Slatted Master Suite' },
      ],
      materialsUsed: ['Honed Travertine', 'Kiln-Dried White Oak', 'Mineral Limewash', 'Bouclé Linen'],
      specifications: [
        { label: 'Scope', value: 'Full Turnkey Residential Architecture & Styling' },
        { label: 'Duration', value: '22 Weeks' },
        { label: 'Lighting', value: 'Warm 2700K Recessed & Architectural Cove' },
      ],
      isFeatured: true,
      isPublished: true,
      order: 0,
      seo: {
        metaTitle: 'Serra Niche Residence | Home Interior Project | Prikshita Interiors',
        metaDescription: 'A 4,200 sq.ft luxury home interior featuring honed travertine and limewash.',
      },
    },
    {
      title: 'Aurelia Sanctuary Villa',
      slug: 'aurelia-sanctuary-villa',
      category: categoryMap['home-interior']._id,
      shortDescription:
        'Crafted for quiet reflection, neutral tones and sculpted timber curves shape a deeply restorative private villa.',
      description:
        'Every threshold inside Aurelia Sanctuary balances warm architectural timber ribs with soft daylight filtering through raw linen drapery, uniting custom joinery with tactile stonework.',
      location: 'Vasant Vihar, New Delhi',
      completionDate: 'August 2025',
      clientName: 'The Malhotra Residence',
      areaSize: '5,800 sq.ft',
      mainImage: MEDIA.aboutBedroom,
      gallery: [
        { url: MEDIA.aboutBedroom, caption: 'Sculptural Timber Canopy Bedroom' },
        { url: MEDIA.materials, caption: 'Curated Stone & Brass Material Board' },
      ],
      materialsUsed: ['Fluted European Oak', 'Brushed Champagne Brass', 'Belgian Linen', 'Sandstone'],
      specifications: [
        { label: 'Scope', value: 'Bespoke Millwork, Master Suites & Living Wing' },
        { label: 'Duration', value: '26 Weeks' },
      ],
      isFeatured: true,
      isPublished: true,
      order: 1,
      seo: {
        metaTitle: 'Aurelia Sanctuary Villa | Prikshita Interiors',
        metaDescription: 'Luxury villa interior in New Delhi with fluted oak and travertine.',
      },
    },
    {
      title: 'Kinetix Precision Plant',
      slug: 'kinetix-precision-plant',
      category: categoryMap['industrial-interior']._id,
      shortDescription:
        'An ultra-clean 45,000 sq.ft precision engineering plant combining anti-static epoxy flooring, acoustic steel-glass cabins, and linear high-bay lighting.',
      description:
        'Prikshita Interiors reimagined industrial workflow by harmonizing heavy-duty 4mm self-leveling polyurethane flooring with sound-attenuated supervisory cabins, ergonomic ESD workstations, and daylight-calibrated 500-lux LED fixtures.',
      location: 'IMT Manesar, Haryana',
      completionDate: 'January 2026',
      clientName: 'Kinetix Robotics India',
      areaSize: '45,000 sq.ft',
      mainImage: MEDIA.industrial,
      gallery: [
        { url: MEDIA.industrial, caption: 'Production Floor & Acoustic Glass Control Wing' },
      ],
      materialsUsed: ['4mm Self-Leveling PU Epoxy', 'Powder-Coated Steel', 'Double-Glazed Acoustic Glass', 'Anodized Aluminum'],
      specifications: [
        { label: 'Floor Load Rating', value: '8 Tons / sq.m Heavy Forklift Grade' },
        { label: 'Acoustic Isolation', value: 'STC 44 dB Supervisory Partitions' },
        { label: 'Illumination', value: '500 Lux Glare-Free Linear High-Bay' },
      ],
      isFeatured: true,
      isPublished: true,
      order: 2,
      seo: {
        metaTitle: 'Kinetix Precision Plant | Industrial Interior | Prikshita Interiors',
        metaDescription: '45,000 sq.ft industrial interior with heavy-duty flooring, acoustic partitions, and workstations.',
      },
    },
    {
      title: 'Vanguard Executive Atelier',
      slug: 'vanguard-executive-atelier',
      category: categoryMap['commercial-interior']._id,
      shortDescription:
        'A landmark corporate headquarters and private client showroom anchored by monolithic travertine and champagne brass.',
      description:
        'Designed for executive poise and fluid collaboration, the Vanguard Atelier integrates a sculptural reception foyer, timber-slatted acoustic boardrooms, and hospitality-grade lounge zones.',
      location: 'CyberHub Tower B, Gurugram',
      completionDate: 'November 2025',
      clientName: 'Vanguard Capital Partners',
      areaSize: '18,500 sq.ft',
      mainImage: MEDIA.commercial,
      gallery: [
        { url: MEDIA.commercial, caption: 'Monolithic Travertine Lobby & Brass Inlays' },
        { url: MEDIA.materials, caption: 'Executive Palette & Hardware' },
      ],
      materialsUsed: ['Fluted Roman Travertine', 'American Walnut Veneer', 'PVD Champagne Brass', 'Acoustic Felt'],
      specifications: [
        { label: 'Scope', value: 'Corporate Office & Private Client Lounge' },
        { label: 'Capacity', value: '140 Workstations + 4 Executive Suites' },
      ],
      isFeatured: true,
      isPublished: true,
      order: 3,
      seo: {
        metaTitle: 'Vanguard Executive Atelier | Commercial Interior | Prikshita Interiors',
        metaDescription: 'Luxury corporate headquarters and showroom interior in Gurugram.',
      },
    },
  ];

  const projectMap = {};
  for (const proj of projectsData) {
    const doc = await Project.findOneAndUpdate(
      { slug: proj.slug },
      { $set: proj },
      { upsert: true, new: true }
    );
    projectMap[proj.slug] = doc;
  }

  // 6. Services across Home, Industrial & Commercial
  const servicesData = [
    // HOME INTERIOR
    {
      title: 'Bespoke Living & Architectural Salons',
      slug: 'bespoke-living-salons',
      category: categoryMap['home-interior']._id,
      shortDescription:
        'Curated living spaces combining sculptural wall treatments, custom joinery, and layered ambient lighting.',
      description:
        'We compose serene living environments rooted in natural materials—mineral limewash, carved white oak, honed travertine, and artisanal textiles—tailored to how your family gathers and unwinds.',
      mainImage: MEDIA.hero,
      imageGallery: [
        { url: MEDIA.hero, caption: 'Sculpted Plaster Living Salon' },
        { url: MEDIA.materials, caption: 'Material & Finish Palette' },
      ],
      features: [
        { title: 'Architectural Wall Finishes', description: 'Hand-troweled limewash, fluted wood paneling, and custom niches.' },
        { title: 'Custom Furniture & Millwork', description: 'Made-to-measure credenzas, seating, and concealed media walls.' },
        { title: 'Layered Lighting Design', description: 'Dimmable cove, accent, and sculptural pendant orchestration.' },
      ],
      specifications: [
        { label: 'Design Timeline', value: '4 – 6 Weeks' },
        { label: 'Turnkey Execution', value: '12 – 18 Weeks' },
        { label: 'Warranty', value: '10-Year Structural Joinery Assurance' },
      ],
      materials: [
        { name: 'Mineral Limewash & Microcement', description: 'Breathable matte architectural surfaces.' },
        { name: 'Kiln-Dried White Oak & Walnut', description: 'FSC-certified solid timber and veneer.' },
      ],
      relatedProjects: [projectMap['serra-niche-residence']._id],
      priceIndicator: 'Bespoke Turnkey Packages',
      timeline: '12 – 18 Weeks',
      order: 0,
      isFeatured: true,
      isPublished: true,
      seo: {
        metaTitle: 'Bespoke Living & Architectural Salons | Home Interior',
        metaDescription: 'Luxury residential living room architecture and custom millwork by Prikshita Interiors.',
      },
    },
    {
      title: 'Modular Kitchens & Sculptural Dining',
      slug: 'modular-kitchens-dining',
      category: categoryMap['home-interior']._id,
      shortDescription:
        'Precision-engineered European-grade modular kitchens and monolithic stone dining rooms.',
      description:
        'Engineered for culinary performance and effortless hosting, integrating moisture-resistant carcasses, Blum/Hettich hardware, quartz or travertine islands, and bespoke dining sanctuaries.',
      mainImage: MEDIA.homeDining,
      imageGallery: [{ url: MEDIA.homeDining, caption: 'Monolithic Dining & Oak Cabinetry' }],
      features: [
        { title: 'Precision Hardware Systems', description: 'Soft-close motorized drawers, tall pantry pull-outs, and pocket doors.' },
        { title: 'Monolithic Stone Islands', description: 'Scratch-resistant sintered stone, quartzite, and honed marble.' },
      ],
      specifications: [
        { label: 'Core Material', value: 'BWP Marine Ply & HDHMR' },
        { label: 'Delivery', value: '6 – 10 Weeks' },
      ],
      materials: [
        { name: 'Sintered Porcelain & Quartzite', description: 'Heat and stain-proof stone surfaces.' },
        { name: 'Anti-Fingerprint Matte Lacquer', description: 'Velvet-touch Italian PU finishes.' },
      ],
      relatedProjects: [projectMap['serra-niche-residence']._id],
      priceIndicator: 'Custom Modular Systems',
      timeline: '6 – 10 Weeks',
      order: 1,
      isFeatured: true,
      isPublished: true,
    },
    {
      title: 'Master Suites & Walk-In Wardrobes',
      slug: 'master-suites-wardrobes',
      category: categoryMap['home-interior']._id,
      shortDescription:
        'Restorative bedroom sanctuaries with integrated acoustic walls, custom beds, and glass-lit wardrobes.',
      description:
        'Every master suite is calibrated for acoustic quietude and visual calm, uniting bespoke leather-lined dressing rooms, circadian lighting, and tactile natural fabrics.',
      mainImage: MEDIA.aboutBedroom,
      imageGallery: [{ url: MEDIA.aboutBedroom, caption: 'Curved Wood-Slat Master Suite' }],
      features: [
        { title: 'Illuminated Walk-In Closets', description: 'Fluted glass shutters, sensor LED strips, and velvet jewelry trays.' },
        { title: 'Acoustic Headboard Walls', description: 'Curved timber slats and upholstered fabric panels.' },
      ],
      specifications: [
        { label: 'Hardware', value: 'Soft-Close Concealed Hinges & Runners' },
        { label: 'Turnaround', value: '8 – 12 Weeks' },
      ],
      materials: [{ name: 'Belgian Bouclé & Linen', description: 'Hypoallergenic organic upholstery.' }],
      relatedProjects: [projectMap['aurelia-sanctuary-villa']._id],
      timeline: '8 – 12 Weeks',
      order: 2,
      isFeatured: false,
      isPublished: true,
    },
    // INDUSTRIAL INTERIOR
    {
      title: 'Factory Interiors & Heavy-Duty Industrial Flooring',
      slug: 'factory-interiors-flooring',
      category: categoryMap['industrial-interior']._id,
      shortDescription:
        'High-load industrial epoxy, PU screed flooring, safety zoning, and end-to-end factory interior fit-outs.',
      description:
        'Designed to sustain continuous heavy machinery, forklift traffic, and chemical exposure while maintaining cleanroom aesthetics, crisp safety demarcation, and zero-dust surfaces.',
      mainImage: MEDIA.industrial,
      imageGallery: [{ url: MEDIA.industrial, caption: 'Seamless Epoxy Industrial Floor & Zone Layout' }],
      features: [
        { title: 'Epoxy & PU Concrete Flooring', description: 'Anti-static (ESD), chemical-resistant, and 8-ton/m² load-rated coatings.' },
        { title: 'OSHA / ISO Safety Zoning', description: 'High-contrast pedestrian walkways, bay markings, and anti-slip finishes.' },
      ],
      specifications: [
        { label: 'Thickness', value: '2mm – 6mm Self-Leveling PU / Epoxy' },
        { label: 'Compressive Strength', value: '> 65 MPa' },
      ],
      materials: [
        { name: 'Solvent-Free Polyurethane Screed', description: 'Thermal-shock and impact resistant.' },
        { name: 'ESD Conductive Epoxy', description: 'Safe for electronics & robotics assembly.' },
      ],
      relatedProjects: [projectMap['kinetix-precision-plant']._id],
      timeline: '4 – 10 Weeks',
      order: 3,
      isFeatured: true,
      isPublished: true,
    },
    {
      title: 'Industrial Workstations, Partitions & Storage Systems',
      slug: 'industrial-workstations-partitions-storage',
      category: categoryMap['industrial-interior']._id,
      shortDescription:
        'Modular aluminum workstations, acoustic steel-glass partitions, and high-density racking solutions.',
      description:
        'Maximize operational throughput with ergonomic production benches, sound-isolated QA/QC & supervisor cabins, and structural mezzanine/pallet storage designed around your material flow.',
      mainImage: MEDIA.industrial,
      imageGallery: [{ url: MEDIA.industrial, caption: 'Acoustic Steel-Glass Supervisory Cabins' }],
      features: [
        { title: 'Acoustic Modular Partitions', description: 'Double-glazed steel frames achieving up to STC 44 dB sound isolation.' },
        { title: 'Ergonomic Workstations', description: 'Integrated power, compressed-air raceways, and ESD-safe worktops.' },
        { title: 'High-Bay Storage & Mezzanines', description: 'Heavy-duty selective pallet racking and modular steel mezzanines.' },
      ],
      specifications: [
        { label: 'Partition Rating', value: 'Fire-Rated & Acoustic STC 42–46 dB' },
        { label: 'Racking Capacity', value: 'Up to 3,500 kg per beam level' },
      ],
      materials: [
        { name: 'Powder-Coated Cold Rolled Steel', description: 'Corrosion-proof structural framing.' },
        { name: 'Toughened Laminated Acoustic Glass', description: 'Visual supervision with noise barrier.' },
      ],
      relatedProjects: [projectMap['kinetix-precision-plant']._id],
      timeline: '6 – 12 Weeks',
      order: 4,
      isFeatured: false,
      isPublished: true,
    },
    {
      title: 'Industrial High-Bay & Task Lighting Systems',
      slug: 'industrial-lighting-systems',
      category: categoryMap['industrial-interior']._id,
      shortDescription:
        'Energy-efficient glare-free high-bay LED arrays, emergency egress lighting, and precision task illumination.',
      description:
        'Engineered lux-level planning for manufacturing lines, inspection stations, and warehouses—cutting energy overhead by up to 45% with daylight harvesting sensors.',
      mainImage: MEDIA.industrial,
      imageGallery: [{ url: MEDIA.industrial, caption: 'Architectural Linear High-Bay Array' }],
      features: [
        { title: 'Lux-Calibrated Engineering', description: 'DIALux simulation for 300–750 lux uniform task coverage.' },
        { title: 'Smart Motion & Daylight Sensors', description: 'Automated aisle dimming for warehouse energy efficiency.' },
      ],
      specifications: [
        { label: 'Efficacy', value: '150+ lm/W IP65 Industrial Grade' },
        { label: 'CRI', value: 'CRI > 85 for Precision Inspection' },
      ],
      materials: [{ name: 'Die-Cast Aluminum Heat Sinks', description: 'Rated for 50,000+ operating hours.' }],
      relatedProjects: [projectMap['kinetix-precision-plant']._id],
      timeline: '3 – 6 Weeks',
      order: 5,
      isFeatured: false,
      isPublished: true,
    },
    // COMMERCIAL INTERIOR
    {
      title: 'Corporate Offices & Executive Suites',
      slug: 'corporate-offices-executive-suites',
      category: categoryMap['commercial-interior']._id,
      shortDescription:
        'Future-ready workplaces, acoustic boardrooms, and flagship executive headquarters that inspire talent.',
      description:
        'We translate corporate culture into spatial architecture—combining focus pods, biophilic lounges, seamless AV integration, and refined executive suites.',
      mainImage: MEDIA.commercial,
      imageGallery: [{ url: MEDIA.commercial, caption: 'Executive Reception & Lounge' }],
      features: [
        { title: 'Acoustic Collaboration Zones', description: 'Baffled ceilings, sound-masking, and glass meeting suites.' },
        { title: 'Turnkey MEP & Smart Automation', description: 'Integrated HVAC zoning, access control, and circadian lighting.' },
      ],
      specifications: [
        { label: 'Turnkey Delivery', value: '10 – 16 Weeks' },
        { label: 'Compliance', value: 'NBC Fire, Safety & LEED-Ready Materials' },
      ],
      materials: [
        { name: 'Fluted Walnut & Travertine', description: 'Warm architectural prestige.' },
        { name: 'PET Acoustic Baffles', description: 'Recycled low-VOC sound absorption.' },
      ],
      relatedProjects: [projectMap['vanguard-executive-atelier']._id],
      timeline: '10 – 16 Weeks',
      order: 6,
      isFeatured: true,
      isPublished: true,
    },
    {
      title: 'Retail Showrooms, Hotels & Fine-Dining Hospitality',
      slug: 'showrooms-hotels-restaurants',
      category: categoryMap['commercial-interior']._id,
      shortDescription:
        'Immersive brand showrooms, boutique hotels, and signature restaurants crafted for memorable guest journeys.',
      description:
        'From dramatic hospitality lobbies and bespoke display vitrines to high-traffic commercial dining rooms, every touchpoint elevates dwell time and brand desire.',
      mainImage: MEDIA.commercial,
      imageGallery: [
        { url: MEDIA.commercial, caption: 'Boutique Showroom & Hospitality Lobby' },
        { url: MEDIA.homeDining, caption: 'Warm Hospitality Dining Concept' },
      ],
      features: [
        { title: 'Dramatic Feature Lighting', description: 'High-CRI track and cove lighting tailored to merchandise & ambience.' },
        { title: 'Commercial-Grade Luxury Finishes', description: 'High-abrasion stone, PVD brass, and stain-resistant upholstery.' },
      ],
      specifications: [
        { label: 'Durability', value: 'Commercial Contract Grade (Martindale 80,000+)' },
      ],
      materials: [{ name: 'PVD Brushed Brass & Roman Travertine', description: 'Timeless commercial luxury.' }],
      relatedProjects: [projectMap['vanguard-executive-atelier']._id],
      timeline: '12 – 20 Weeks',
      order: 7,
      isFeatured: false,
      isPublished: true,
    },
    {
      title: 'Healthcare Clinics & Wellness Sanctuaries',
      slug: 'healthcare-wellness-interiors',
      category: categoryMap['commercial-interior']._id,
      shortDescription:
        'Calming, hygienic clinical suites and wellness studios balancing antimicrobial performance with warm hospitality.',
      description:
        'Reimagining clinical environments with non-porous seamless surfaces, warm biophilic waiting lounges, and intuitive patient-flow zoning.',
      mainImage: MEDIA.aboutBedroom,
      imageGallery: [{ url: MEDIA.aboutBedroom, caption: 'Calm Biophilic Recovery & Wellness Suite' }],
      features: [
        { title: 'Antimicrobial Non-Porous Surfaces', description: 'Seamless Corian/quartz counters and medical-grade flooring.' },
        { title: 'Patient-Centric Calm', description: 'Soft indirect lighting and acoustic privacy across consultation rooms.' },
      ],
      specifications: [
        { label: 'Hygiene Standard', value: 'Low-VOC, Zero-Joint Washable Finishes' },
      ],
      materials: [{ name: 'Solid Surface & Antimicrobial Laminates', description: 'Certified clinical durability.' }],
      relatedProjects: [projectMap['vanguard-executive-atelier']._id],
      timeline: '8 – 14 Weeks',
      order: 8,
      isFeatured: false,
      isPublished: true,
    },
  ];

  for (const svc of servicesData) {
    await Service.findOneAndUpdate({ slug: svc.slug }, { $set: svc }, { upsert: true, new: true });
  }

  // 7. Gallery Items
  const gallerySeed = [
    {
      title: 'Sculpted Limewash Living Salon',
      description: 'Organic plaster curves, carved oak console, and serene natural light.',
      imageUrl: MEDIA.hero,
      category: categoryMap['home-interior']._id,
      tags: ['Living Room', 'Limewash', 'Minimalist'],
      isFeatured: true,
      order: 0,
    },
    {
      title: 'Honed Travertine Dining & Kitchen',
      description: 'Monolithic sandstone dining paired with tiered woven linen chandelier.',
      imageUrl: MEDIA.homeDining,
      category: categoryMap['home-interior']._id,
      tags: ['Dining', 'Kitchen', 'Travertine'],
      isFeatured: true,
      order: 1,
    },
    {
      title: 'Curved Oak Sanctuary Bedroom',
      description: 'Flowing slatted oak architecture and Belgian linen upholstery.',
      imageUrl: MEDIA.aboutBedroom,
      category: categoryMap['home-interior']._id,
      tags: ['Bedroom', 'Timber', 'Sanctuary'],
      isFeatured: true,
      order: 2,
    },
    {
      title: 'Precision Production & Epoxy Floor',
      description: 'Seamless satin PU industrial floor with steel-glass acoustic cabins.',
      imageUrl: MEDIA.industrial,
      category: categoryMap['industrial-interior']._id,
      tags: ['Factory', 'Epoxy Flooring', 'Workstations'],
      isFeatured: true,
      order: 3,
    },
    {
      title: 'Executive Travertine Reception',
      description: 'Monolithic fluted reception desk with warm walnut and brass inlays.',
      imageUrl: MEDIA.commercial,
      category: categoryMap['commercial-interior']._id,
      tags: ['Office', 'Lobby', 'Commercial'],
      isFeatured: true,
      order: 4,
    },
    {
      title: 'Curated Studio Material Palette',
      description: 'Travertine, white oak, brushed champagne brass, and bouclé swatches.',
      imageUrl: MEDIA.materials,
      category: categoryMap['home-interior']._id,
      tags: ['Materials', 'Brass', 'Stone'],
      isFeatured: false,
      order: 5,
    },
  ];

  if ((await Gallery.countDocuments()) === 0) {
    await Gallery.insertMany(gallerySeed);
  }

  // 8. Testimonials
  const testimonialsSeed = [
    {
      clientName: 'Ananya & Siddharth Kapoor',
      roleOrCompany: 'Homeowners, Serra Niche Residence',
      location: 'Gurugram',
      projectType: 'Home Interior',
      quote:
        'Prikshita Interiors transformed our apartment into a calm, luminous sanctuary. Every curve of plaster and grain of oak feels deeply intentional and effortless to live in.',
      rating: 5,
      project: projectMap['serra-niche-residence']._id,
      isFeatured: true,
      order: 0,
    },
    {
      clientName: 'Vikramaditya Mehta',
      roleOrCompany: 'Managing Director, Kinetix Robotics',
      location: 'IMT Manesar',
      projectType: 'Industrial Interior',
      quote:
        'Rarely do you find an interior firm that understands heavy industrial tolerances and architectural clarity equally well. Our plant floor and acoustic control wings run like clockwork.',
      rating: 5,
      project: projectMap['kinetix-precision-plant']._id,
      isFeatured: true,
      order: 1,
    },
    {
      clientName: 'Rhea Nair',
      roleOrCompany: 'Partner, Vanguard Capital',
      location: 'CyberHub, Gurugram',
      projectType: 'Commercial Interior',
      quote:
        'Our clients remark on the quiet authority of our reception and boardrooms the moment they step off the elevator. Delivered on schedule with impeccable detailing.',
      rating: 5,
      project: projectMap['vanguard-executive-atelier']._id,
      isFeatured: true,
      order: 2,
    },
  ];

  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.insertMany(testimonialsSeed);
  }

  // 9. Team Members
  const teamSeed = [
    {
      name: 'Prikshita Sharma',
      designation: 'Founder & Principal Architect',
      bio: 'With over 14 years leading luxury residential and landmark commercial commissions, Prikshita anchors the studio’s material-first philosophy and architectural precision.',
      photo: MEDIA.aboutBedroom,
      experienceYears: '14+ Years',
      specialty: 'Architectural Concepts & Luxury Residential',
      isPublished: true,
      order: 0,
    },
    {
      name: 'Arjun Deshmukh',
      designation: 'Director — Industrial & MEP Engineering',
      bio: 'Specializing in industrial flooring systems, acoustic zoning, and turnkey plant interiors, Arjun ensures every facility exceeds operational and safety benchmarks.',
      photo: MEDIA.industrial,
      experienceYears: '12+ Years',
      specialty: 'Industrial Facilities & Turnkey MEP',
      isPublished: true,
      order: 1,
    },
    {
      name: 'Meera Krishnan',
      designation: 'Head of Commercial & Material Curation',
      bio: 'Leading hospitality, retail, and corporate workplace design, Meera curates global stones, bespoke millwork, and tactile FF&E programs.',
      photo: MEDIA.materials,
      experienceYears: '10+ Years',
      specialty: 'Commercial Workplaces & FF&E',
      isPublished: true,
      order: 2,
    },
  ];

  if ((await TeamMember.countDocuments()) === 0) {
    await TeamMember.insertMany(teamSeed);
  }

  // 10. SEO Settings Registry
  const seoSeed = [
    {
      routeKey: 'home',
      label: 'Homepage (/)',
      seo: {
        metaTitle: 'Prikshita Interiors | Curating Unique, Luxury Experiences',
        metaDescription:
          'Bespoke Home Interiors, High-Performance Industrial Interiors, and Landmark Commercial Spaces by Prikshita Interiors.',
        metaKeywords: 'Prikshita Interiors, luxury interior design, home interior, industrial interior, commercial interior',
        ogImage: MEDIA.logoFull,
      },
    },
    {
      routeKey: 'about',
      label: 'About Us (/about)',
      seo: {
        metaTitle: 'About Us | Prikshita Interiors',
        metaDescription: 'Discover our story, design philosophy, leadership team, and architectural craft.',
        ogImage: MEDIA.aboutBedroom,
      },
    },
    {
      routeKey: 'services',
      label: 'Services (/services)',
      seo: {
        metaTitle: 'Our Services | Home, Industrial & Commercial Interiors',
        metaDescription: 'Explore our end-to-end Home, Industrial, and Commercial interior architecture services.',
        ogImage: MEDIA.commercial,
      },
    },
    {
      routeKey: 'projects',
      label: 'Portfolio & Projects (/projects)',
      seo: {
        metaTitle: 'Portfolio | Featured Interior Projects | Prikshita Interiors',
        metaDescription: 'Explore completed residential, industrial, and commercial projects.',
        ogImage: MEDIA.homeDining,
      },
    },
    {
      routeKey: 'gallery',
      label: 'Gallery (/gallery)',
      seo: {
        metaTitle: 'Design Gallery | Prikshita Interiors',
        metaDescription: 'Curated architectural photography across Home, Industrial, and Commercial spaces.',
        ogImage: MEDIA.hero,
      },
    },
    {
      routeKey: 'contact',
      label: 'Contact (/contact)',
      seo: {
        metaTitle: 'Contact Us | Book a Design Consultation | Prikshita Interiors',
        metaDescription: 'Reach our Noida Sector 7 design studio for Home, Industrial, or Commercial interior consultations.',
        ogImage: MEDIA.logoFull,
      },
    },
  ];

  for (const s of seoSeed) {
    await SEOSettings.findOneAndUpdate({ routeKey: s.routeKey }, { $set: s }, { upsert: true });
  }

  // 11. Pages & Structured PageSections
  const upsertPageWithSections = async (pageDef, sectionsDef) => {
    let page = await Page.findOne({ slug: pageDef.slug });
    if (!page) {
      page = await Page.create({
        ...pageDef,
        updatedBy: superAdmin._id,
        publishedAt: new Date(),
      });
      const docs = sectionsDef.map((sec, idx) => ({
        ...sec,
        page: page._id,
        order: idx,
      }));
      await PageSection.insertMany(docs);
    }
    return page;
  };

  // HOME PAGE (matching every single homepage section required + reference video design!)
  await upsertPageWithSections(
    {
      title: 'Home',
      slug: 'home',
      description: 'Prikshita Interiors dynamic editorial homepage',
      status: 'published',
      pageType: 'home',
      isSystemPage: true,
      seo: {
        metaTitle: 'Prikshita Interiors | Curating Unique, Luxury Experiences',
        metaDescription:
          'Prikshita Interiors is a full-spectrum interior design studio crafting emotional, precision-engineered Home, Industrial, and Commercial spaces.',
        ogImage: MEDIA.logoFull,
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Hero Banner',
        isVisible: true,
        content: {
          eyebrow: 'PRIKSHITA INTERIORS — CURATING UNIQUE, LUXURY EXPERIENCES',
          headingLine1: 'MATERIAL.',
          headingLine2: 'MEANING.',
          headingLine2ItalicPrefix: 'M',
          headingLine3: 'MOOD.',
          subtitle:
            'Prikshita Interiors is a bespoke architectural & interior studio creating light-filled, emotionally resonant homes, high-precision industrial facilities, and landmark commercial spaces.',
          primaryCtaLabel: 'GET IN TOUCH',
          primaryCtaLink: '/contact',
          secondaryCtaLabel: 'EXPLORE PROJECTS',
          secondaryCtaLink: '/projects',
        },
        images: [
          {
            url: MEDIA.heroSwiperCorporates,
            alt: 'Corporates Interior Architecture',
            caption: 'Corporates',
            role: 'slide',
          },
          {
            url: MEDIA.heroSwiperIndustrial,
            alt: 'Industrial Interior Engineering',
            caption: 'Industrial',
            role: 'slide',
          },
          {
            url: MEDIA.heroSwiperResidential,
            alt: 'Residential Luxury Living',
            caption: 'Residential',
            role: 'slide',
          },
        ],
        config: { overlayOpacity: 0.45, fullHeight: true, autoPlayInterval: 3500 },
      },
      {
        sectionType: 'about_intro',
        adminLabel: 'About Introduction',
        isVisible: true,
        content: {
          eyebrow: 'ABOUT US',
          heading: 'DESIGN WITH INTENTION',
          italicWord: 'INTENTION',
          body: 'At Prikshita Interiors, we believe interior architecture is not only about how a space looks — it is about how effortlessly it performs and makes you feel. We approach every residential, industrial, and commercial commission as a layered composition of light, material honesty, and enduring craft.',
          ctaLabel: 'LEARN MORE',
          ctaLink: '/about',
        },
        images: [
          { url: MEDIA.aboutBedroom, alt: 'Sculpted bedroom sanctuary', role: 'primary' },
          { url: MEDIA.materials, alt: 'Natural stone and oak textures', role: 'secondary' },
        ],
        config: { backgroundTheme: 'light' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Home Interior Practice',
        isVisible: true,
        content: {
          eyebrow: '01 / RESIDENTIAL PRACTICE',
          heading: 'HOME INTERIOR',
          italicWord: 'INTERIOR',
          subtitle:
            'Sanctuaries of warmth and quiet poise — from monolithic travertine kitchens and sculptural living salons to custom walk-in wardrobes and turnkey villa builds.',
          ctaLabel: 'EXPLORE HOME INTERIORS',
          ctaLink: '/services/home-interior',
        },
        images: [{ url: MEDIA.homeDining, alt: 'Luxury Home Interior Dining', role: 'banner' }],
        config: { categorySlug: 'home-interior', limit: 3, backgroundTheme: 'warm' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Industrial Interior Practice',
        isVisible: true,
        content: {
          eyebrow: '02 / INDUSTRIAL PRACTICE',
          heading: 'INDUSTRIAL INTERIOR',
          italicWord: 'INDUSTRIAL',
          subtitle:
            'Precision-engineered factory interiors, heavy-duty PU & epoxy flooring, ergonomic workstations, acoustic steel-glass partitions, high-bay storage, and task-calibrated lighting.',
          ctaLabel: 'EXPLORE INDUSTRIAL SOLUTIONS',
          ctaLink: '/services/industrial-interior',
        },
        images: [{ url: MEDIA.industrial, alt: 'Modern Industrial Interior', role: 'banner' }],
        config: { categorySlug: 'industrial-interior', limit: 3, backgroundTheme: 'light' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Commercial Interior Practice',
        isVisible: true,
        content: {
          eyebrow: '03 / COMMERCIAL PRACTICE',
          heading: 'COMMERCIAL INTERIOR',
          italicWord: 'COMMERCIAL',
          subtitle:
            'Architectural distinction for corporate offices, flagship showrooms, boutique hotels, fine-dining restaurants, and calming healthcare spaces.',
          ctaLabel: 'EXPLORE COMMERCIAL SPACES',
          ctaLink: '/services/commercial-interior',
        },
        images: [{ url: MEDIA.commercial, alt: 'Commercial Executive Lobby', role: 'banner' }],
        config: { categorySlug: 'commercial-interior', limit: 3, backgroundTheme: 'warm' },
      },
      {
        sectionType: 'featured_projects',
        adminLabel: 'Featured Projects Showcase',
        isVisible: true,
        content: {
          eyebrow: 'PROJECTS',
          heading: 'IMPRESSIONS THAT ENDURE',
          italicWord: 'ENDURE',
          subtitle: 'Selected works across private residences, precision plants, and commercial headquarters.',
          ctaLabel: 'VIEW ALL PROJECTS',
          ctaLink: '/projects',
        },
        images: [],
        config: { limit: 6, featuredOnly: true, layout: 'carousel' },
      },
      {
        sectionType: 'services_overview',
        adminLabel: 'Design Disciplines (2x2 Grid)',
        isVisible: true,
        content: {
          eyebrow: 'CAPABILITIES',
          heading: 'DESIGN THAT RESONATES',
          italicWord: 'RESONATES',
          subtitle:
            'We offer more than aesthetics — we orchestrate clarity, material longevity, engineering rigor, and turnkey delivery.',
          ctaLabel: 'GET IN TOUCH',
          ctaLink: '/contact',
          footerNote: 'Comprehensive architectural execution tailored for calm, precision, and enduring value.',
          cards: [
            {
              number: '01',
              title: 'HOME INTERIORS',
              description: 'Full residential design packages, bespoke kitchens, wardrobes, lighting & styling.',
              image: MEDIA.homeDining,
              link: '/services/home-interior',
              meta: 'Residential Turnkey',
            },
            {
              number: '02',
              title: 'INDUSTRIAL INTERIORS',
              description: 'Epoxy/PU flooring, workstations, acoustic partitions, high-bay storage & lighting.',
              image: MEDIA.industrial,
              link: '/services/industrial-interior',
              meta: 'Engineering & Fit-Out',
            },
            {
              number: '03',
              title: 'COMMERCIAL INTERIORS',
              description: 'Executive offices, flagship showrooms, hospitality lounges, dining & clinics.',
              image: MEDIA.commercial,
              link: '/services/commercial-interior',
              meta: 'Workplace & Hospitality',
            },
            {
              number: '04',
              title: 'TURNKEY SUPERVISION',
              description: 'Single-point procurement, MEP coordination, site craftsmanship & handover.',
              image: MEDIA.materials,
              link: '/services',
              meta: 'End-to-End Execution',
            },
          ],
        },
        images: [{ url: MEDIA.hero, alt: 'Architectural Studio Backdrop', role: 'background' }],
        config: { backgroundTheme: 'dark' },
      },
      {
        sectionType: 'why_choose_us',
        adminLabel: 'Why Choose Us',
        isVisible: true,
        content: {
          eyebrow: 'THE PRIKSHITA STANDARD',
          heading: 'WHY CHOOSE US',
          italicWord: 'CHOOSE',
          subtitle: 'Every commission is governed by architectural rigor, transparent milestones, and material integrity.',
          items: [
            {
              number: '01',
              title: 'Bespoke Material Curation',
              description: 'Direct sourcing of Italian travertine, FSC timbers, German hardware, and industrial-grade polymers.',
            },
            {
              number: '02',
              title: 'In-House Engineering & MEP',
              description: 'Dedicated civil, electrical, HVAC, lighting, and industrial flooring specialists under one roof.',
            },
            {
              number: '03',
              title: 'Fixed-Timeline Turnkey Delivery',
              description: 'Milestone-tracked execution schedules with weekly photographic audits and transparent BOQs.',
            },
            {
              number: '04',
              title: '10-Year Craftsmanship Assurance',
              description: 'Long-term structural joinery warranty and dedicated post-handover maintenance support.',
            },
          ],
        },
        images: [{ url: MEDIA.materials, alt: 'Material curation', role: 'accent' }],
        config: { backgroundTheme: 'light' },
      },
      {
        sectionType: 'working_process',
        adminLabel: 'Working Process',
        isVisible: true,
        content: {
          eyebrow: 'METHODOLOGY',
          heading: 'OUR WORKING PROCESS',
          italicWord: 'PROCESS',
          subtitle: 'From initial spatial discovery to final architectural styling, our four-phase methodology ensures clarity.',
          steps: [
            {
              stepNumber: '01',
              title: 'Discovery & Spatial Audit',
              duration: 'Week 1 – 2',
              description: 'Site measurement, structural/MEP feasibility, lifestyle or workflow mapping, and budget framing.',
            },
            {
              stepNumber: '02',
              title: 'Concept & 3D Visualization',
              duration: 'Week 3 – 5',
              description: 'Moodboards, tactile material samples, photorealistic 3D renders, and lighting simulations.',
            },
            {
              stepNumber: '03',
              title: 'Technical GFC & Fabrication',
              duration: 'Week 6 – 14',
              description: 'Good-for-Construction drawings, factory millwork, flooring systems, and MEP execution.',
            },
            {
              stepNumber: '04',
              title: 'Styling & Handover',
              duration: 'Final 2 Weeks',
              description: 'Quality snags, FF&E installation, art curation, and final key handover with documentation.',
            },
          ],
        },
        images: [],
        config: { backgroundTheme: 'warm' },
      },
      {
        sectionType: 'stats',
        adminLabel: 'Statistics & Achievements',
        isVisible: true,
        content: {
          eyebrow: 'BY THE NUMBERS',
          heading: 'CRAFT MEASURED IN LONGEVITY',
          italicWord: 'LONGEVITY',
          items: [
            { value: '185', suffix: '+', label: 'Completed Commissions', sublabel: 'Across Home, Industrial & Commercial' },
            { value: '14', suffix: ' Yrs', label: 'Studio Heritage', sublabel: 'Architectural & Turnkey Practice' },
            { value: '2.4M', suffix: ' sq.ft', label: 'Spaces Transformed', sublabel: 'Pan-India Execution' },
            { value: '98', suffix: '%', label: 'On-Schedule Handover', sublabel: 'Milestone-Tracked Delivery' },
          ],
        },
        images: [],
        config: { backgroundTheme: 'dark' },
      },
      {
        sectionType: 'testimonials',
        adminLabel: 'Client Testimonials',
        isVisible: true,
        content: {
          eyebrow: 'CLIENT VOICES',
          heading: 'TRUSTED BY DISCERNING CLIENTS',
          italicWord: 'DISCERNING',
          subtitle: 'Perspectives from homeowners, industrial directors, and commercial leaders.',
        },
        images: [],
        config: { limit: 6, backgroundTheme: 'light' },
      },
      {
        sectionType: 'client_logos',
        adminLabel: 'Client & Partner Logos',
        isVisible: true,
        content: {
          eyebrow: 'PARTNERS & PATRONS',
          heading: 'ORGANIZATIONS WE HAVE SHAPED SPACES FOR',
          logos: [
            { name: 'Kinetix Robotics', sector: 'Industrial' },
            { name: 'Vanguard Capital', sector: 'Commercial' },
            { name: 'Aurelia Estates', sector: 'Residential' },
            { name: 'Solstice Hospitality', sector: 'Hospitality' },
            { name: 'Meridian MedCare', sector: 'Healthcare' },
            { name: 'Arbor Craft Works', sector: 'Manufacturing' },
          ],
        },
        images: [],
        config: { backgroundTheme: 'warm' },
      },
      {
        sectionType: 'gallery',
        adminLabel: 'Curated Gallery',
        isVisible: true,
        content: {
          eyebrow: 'GALLERY',
          heading: 'NOTES FROM THE STUDIO',
          italicWord: 'STUDIO',
          subtitle: 'A curated visual index of light, stone, timber, and structural craft across our practices.',
          ctaLabel: 'VIEW FULL GALLERY',
          ctaLink: '/gallery',
        },
        images: [],
        config: { limit: 6, showFilters: true, backgroundTheme: 'light' },
      },
      {
        sectionType: 'contact_cta',
        adminLabel: 'Contact CTA & Form',
        isVisible: true,
        content: {
          eyebrow: 'CONTACT US',
          heading: "LET'S BEGIN A CONVERSATION",
          italicWord: 'CONVERSATION',
          subtitle:
            'Tell us more about your residence, industrial facility, or commercial space. Our principal team will guide you from concept to completion with care and precision.',
          ctaLabel: 'SEND REQUEST',
        },
        images: [],
        config: { showForm: true, backgroundTheme: 'light' },
      },
    ]
  );

  // ABOUT US PAGE
  await upsertPageWithSections(
    {
      title: 'About Us',
      slug: 'about',
      description: 'Our story, history, mission, vision, values, achievements, and studio leadership.',
      status: 'published',
      pageType: 'about',
      isSystemPage: true,
      seo: {
        metaTitle: 'About Prikshita Interiors | Architectural & Interior Studio',
        metaDescription:
          'Learn about Prikshita Interiors—our history, mission, vision, values, multidisciplinary team, and 14+ years of design excellence.',
        ogImage: MEDIA.aboutBedroom,
      },
    },
    [
      {
        sectionType: 'about_intro',
        adminLabel: 'Company Introduction',
        isVisible: true,
        content: {
          eyebrow: 'OUR STUDIO',
          heading: 'CRAFTING SPACES OF QUIET PERMANENCE',
          italicWord: 'PERMANENCE',
          body: 'Founded with a singular vision to bridge refined architectural artistry with disciplined engineering, Prikshita Interiors serves discerning homeowners, forward-looking industries, and ambitious commercial brands across India.',
          ctaLabel: 'SCHEDULE A CONSULTATION',
          ctaLink: '/contact',
        },
        images: [
          { url: MEDIA.aboutBedroom, alt: 'Prikshita Interiors Master Suite', role: 'primary' },
          { url: MEDIA.materials, alt: 'Studio Materials', role: 'secondary' },
        ],
        config: { backgroundTheme: 'light' },
      },
      {
        sectionType: 'company_story',
        adminLabel: 'History, Mission, Vision & Values',
        isVisible: true,
        content: {
          eyebrow: 'HERITAGE & ETHOS',
          heading: 'HISTORY, MISSION & VALUES',
          italicWord: 'MISSION',
          historyTitle: 'Our Journey Since 2012',
          historyText:
            'What began as a boutique residential design atelier in Gurugram has evolved into a multidisciplinary powerhouse with dedicated studios for Home Luxury, Industrial Turnkey Fit-Outs, and Commercial Architecture—having delivered over 2.4 million square feet of thoughtfully built environments.',
          missionTitle: 'Our Mission',
          missionText:
            'To curate unique, luxury and high-performance experiences by uniting honest materials, ergonomic intelligence, and transparent turnkey execution.',
          visionTitle: 'Our Vision',
          visionText:
            'To set the benchmark for holistic interior architecture where residential serenity, industrial productivity, and commercial distinction coexist seamlessly.',
          values: [
            { title: 'Material Honesty', description: 'Celebrating natural stone, solid timber, breathable limewash, and certified industrial surfaces.' },
            { title: 'Architectural Precision', description: 'Millimeter-accurate GFC drawings, MEP coordination, and zero-compromise site supervision.' },
            { title: 'Human-Centered Ergonomics', description: 'Designing around daylight, acoustics, air quality, and effortless daily circulation.' },
            { title: 'Stewardship & Trust', description: 'Transparent costing, realistic timelines, and enduring client relationships.' },
          ],
        },
        images: [{ url: MEDIA.hero, alt: 'Studio Craftsmanship', role: 'feature' }],
        config: { backgroundTheme: 'warm' },
      },
      {
        sectionType: 'stats',
        adminLabel: 'Experience & Achievements',
        isVisible: true,
        content: {
          eyebrow: 'ACHIEVEMENTS',
          heading: 'EXPERIENCE IN EVERY SQUARE FOOT',
          italicWord: 'EXPERIENCE',
          items: [
            { value: '185', suffix: '+', label: 'Completed Projects', sublabel: 'Residential, Industrial & Commercial' },
            { value: '14', suffix: '+', label: 'Years of Practice', sublabel: 'Established 2012' },
            { value: '28', suffix: '', label: 'Design & Site Specialists', sublabel: 'Architects, Engineers & Artisans' },
            { value: '12', suffix: '', label: 'Industry Honours', sublabel: 'Architectural & Turnkey Excellence' },
          ],
        },
        images: [],
        config: { backgroundTheme: 'dark' },
      },
      {
        sectionType: 'team',
        adminLabel: 'Studio Leadership Team',
        isVisible: true,
        content: {
          eyebrow: 'LEADERSHIP',
          heading: 'THE MINDS BEHIND THE STUDIO',
          italicWord: 'MINDS',
          subtitle: 'A multidisciplinary collective of architects, industrial engineers, and material curators.',
        },
        images: [],
        config: { backgroundTheme: 'light' },
      },
      {
        sectionType: 'contact_cta',
        adminLabel: 'About Contact CTA',
        isVisible: true,
        content: {
          eyebrow: 'WORK WITH US',
          heading: "LET'S SHAPE YOUR NEXT SPACE",
          italicWord: 'SPACE',
          subtitle: 'Connect with our studio team to discuss your residential, industrial, or commercial project.',
          ctaLabel: 'GET IN TOUCH',
        },
        images: [],
        config: { showForm: true, backgroundTheme: 'warm' },
      },
    ]
  );

  // SERVICES MASTER PAGE
  await upsertPageWithSections(
    {
      title: 'Services',
      slug: 'services',
      description: 'Comprehensive Home, Industrial, and Commercial Interior Design Services',
      status: 'published',
      pageType: 'services',
      isSystemPage: true,
      seo: {
        metaTitle: 'Services | Home, Industrial & Commercial Interiors | Prikshita Interiors',
        metaDescription: 'Explore tailored interior solutions across Residential Homes, Industrial Facilities, and Commercial Destinations.',
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Services Hero',
        isVisible: true,
        content: {
          eyebrow: 'OUR PRACTICES',
          headingLine1: 'DESIGN',
          headingLine2: 'TAILORED TO',
          headingLine2ItalicPrefix: 'T',
          headingLine3: 'PURPOSE.',
          subtitle:
            'Three specialized interior practices—Residential Sanctuaries, Industrial Engineering Environments, and Commercial Landmarks—executed end-to-end.',
          primaryCtaLabel: 'BOOK CONSULTATION',
          primaryCtaLink: '/contact',
        },
        images: [{ url: MEDIA.commercial, alt: 'Prikshita Interiors Practices', role: 'background' }],
        config: { overlayOpacity: 0.5, fullHeight: false },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Home Interior Section',
        isVisible: true,
        content: {
          eyebrow: 'PRACTICE 01',
          heading: 'HOME INTERIOR',
          italicWord: 'HOME',
          subtitle: 'Living rooms, modular kitchens, master suites, and full-home turnkey residences.',
          ctaLabel: 'VIEW ALL HOME SERVICES',
          ctaLink: '/services/home-interior',
        },
        images: [{ url: MEDIA.homeDining, alt: 'Home Interior', role: 'banner' }],
        config: { categorySlug: 'home-interior', limit: 6, backgroundTheme: 'light' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Industrial Interior Section',
        isVisible: true,
        content: {
          eyebrow: 'PRACTICE 02',
          heading: 'INDUSTRIAL INTERIOR',
          italicWord: 'INDUSTRIAL',
          subtitle: 'Factory interiors, PU/epoxy flooring, workstations, acoustic partitions, storage & lighting.',
          ctaLabel: 'VIEW ALL INDUSTRIAL SERVICES',
          ctaLink: '/services/industrial-interior',
        },
        images: [{ url: MEDIA.industrial, alt: 'Industrial Interior', role: 'banner' }],
        config: { categorySlug: 'industrial-interior', limit: 6, backgroundTheme: 'warm' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Commercial Interior Section',
        isVisible: true,
        content: {
          eyebrow: 'PRACTICE 03',
          heading: 'COMMERCIAL INTERIOR',
          italicWord: 'COMMERCIAL',
          subtitle: 'Corporate offices, retail showrooms, hotels, restaurants, and healthcare clinics.',
          ctaLabel: 'VIEW ALL COMMERCIAL SERVICES',
          ctaLink: '/services/commercial-interior',
        },
        images: [{ url: MEDIA.commercial, alt: 'Commercial Interior', role: 'banner' }],
        config: { categorySlug: 'commercial-interior', limit: 6, backgroundTheme: 'light' },
      },
    ]
  );

  // DEDICATED SERVICE CATEGORY PAGES (Home, Industrial, Commercial)
  await upsertPageWithSections(
    {
      title: 'Home Interior',
      slug: 'home-interior',
      description: 'Bespoke Home Interior Design Services',
      status: 'published',
      pageType: 'service_category',
      isSystemPage: true,
      seo: {
        metaTitle: 'Home Interior Design | Prikshita Interiors',
        metaDescription: 'Luxury residential interiors, modular kitchens, bedrooms, and turnkey homes.',
        ogImage: MEDIA.homeDining,
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Home Interior Hero',
        isVisible: true,
        content: {
          eyebrow: 'RESIDENTIAL PRACTICE',
          headingLine1: 'SERENE',
          headingLine2: 'LIVING',
          headingLine2ItalicPrefix: 'L',
          headingLine3: 'SANCTUARIES.',
          subtitle: 'Warm textures, sculptural joinery, and thoughtful natural light crafted around your daily rituals.',
          primaryCtaLabel: 'PLAN YOUR HOME',
          primaryCtaLink: '/contact',
        },
        images: [{ url: MEDIA.homeDining, alt: 'Home Interior', role: 'background' }],
        config: { overlayOpacity: 0.45, fullHeight: false },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Home Interior Services List',
        isVisible: true,
        content: {
          eyebrow: 'HOME SERVICES',
          heading: 'RESIDENTIAL CAPABILITIES',
          italicWord: 'RESIDENTIAL',
          subtitle: 'Every home service includes bespoke material curation, 3D visualization, and turnkey execution.',
        },
        images: [],
        config: { categorySlug: 'home-interior', limit: 12, backgroundTheme: 'light' },
      },
      {
        sectionType: 'featured_projects',
        adminLabel: 'Home Projects',
        isVisible: true,
        content: {
          eyebrow: 'RESIDENTIAL PORTFOLIO',
          heading: 'COMPLETED HOMES',
          italicWord: 'HOMES',
          subtitle: 'Realized residences showcasing our material craft.',
        },
        images: [],
        config: { categorySlug: 'home-interior', limit: 6, layout: 'grid' },
      },
    ]
  );

  await upsertPageWithSections(
    {
      title: 'Industrial Interior',
      slug: 'industrial-interior',
      description: 'Factory Interiors, Industrial Flooring, Workstations, Partitions, Storage & Lighting',
      status: 'published',
      pageType: 'service_category',
      isSystemPage: true,
      seo: {
        metaTitle: 'Industrial Interior Solutions | Prikshita Interiors',
        metaDescription: 'Factory interiors, industrial flooring, workstations, partitions, storage solutions, and lighting.',
        ogImage: MEDIA.industrial,
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Industrial Hero',
        isVisible: true,
        content: {
          eyebrow: 'INDUSTRIAL PRACTICE',
          headingLine1: 'PRECISION',
          headingLine2: 'BUILT FOR',
          headingLine2ItalicPrefix: 'B',
          headingLine3: 'SCALE.',
          subtitle:
            'Factory interiors, heavy-duty epoxy & PU flooring, ergonomic workstations, acoustic partitions, high-bay storage, and task-calibrated lighting.',
          primaryCtaLabel: 'REQUEST SITE AUDIT',
          primaryCtaLink: '/contact',
        },
        images: [{ url: MEDIA.industrial, alt: 'Industrial Facility', role: 'background' }],
        config: { overlayOpacity: 0.5, fullHeight: false },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Industrial Services List',
        isVisible: true,
        content: {
          eyebrow: 'INDUSTRIAL CAPABILITIES',
          heading: 'ENGINEERED PLANT INTERIORS',
          italicWord: 'ENGINEERED',
          subtitle: 'Built to ISO, safety, and heavy-load operational benchmarks.',
        },
        images: [],
        config: { categorySlug: 'industrial-interior', limit: 12, backgroundTheme: 'light' },
      },
      {
        sectionType: 'featured_projects',
        adminLabel: 'Industrial Projects',
        isVisible: true,
        content: {
          eyebrow: 'INDUSTRIAL PORTFOLIO',
          heading: 'COMMISSIONED FACILITIES',
          italicWord: 'FACILITIES',
          subtitle: 'High-efficiency plants and manufacturing studios.',
        },
        images: [],
        config: { categorySlug: 'industrial-interior', limit: 6, layout: 'grid' },
      },
    ]
  );

  await upsertPageWithSections(
    {
      title: 'Commercial Interior',
      slug: 'commercial-interior',
      description: 'Offices, Showrooms, Hotels, Restaurants, Healthcare & Commercial Interiors',
      status: 'published',
      pageType: 'service_category',
      isSystemPage: true,
      seo: {
        metaTitle: 'Commercial Interior Architecture | Prikshita Interiors',
        metaDescription: 'Offices, showrooms, hotels, restaurants, and healthcare interiors by Prikshita Interiors.',
        ogImage: MEDIA.commercial,
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Commercial Hero',
        isVisible: true,
        content: {
          eyebrow: 'COMMERCIAL PRACTICE',
          headingLine1: 'SPACES',
          headingLine2: 'THAT ELEVATE',
          headingLine2ItalicPrefix: 'E',
          headingLine3: 'BRANDS.',
          subtitle:
            'Executive offices, flagship retail showrooms, boutique hotels, signature dining rooms, and calming healthcare centers.',
          primaryCtaLabel: 'DISCUSS YOUR SPACE',
          primaryCtaLink: '/contact',
        },
        images: [{ url: MEDIA.commercial, alt: 'Commercial Reception Lobby', role: 'background' }],
        config: { overlayOpacity: 0.45, fullHeight: false },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Commercial Services List',
        isVisible: true,
        content: {
          eyebrow: 'COMMERCIAL CAPABILITIES',
          heading: 'WORKPLACE, RETAIL & HOSPITALITY',
          italicWord: 'HOSPITALITY',
          subtitle: 'Turnkey execution tailored for brand prestige, acoustics, and high footfall durability.',
        },
        images: [],
        config: { categorySlug: 'commercial-interior', limit: 12, backgroundTheme: 'light' },
      },
      {
        sectionType: 'featured_projects',
        adminLabel: 'Commercial Projects',
        isVisible: true,
        content: {
          eyebrow: 'COMMERCIAL PORTFOLIO',
          heading: 'LANDMARK DESTINATIONS',
          italicWord: 'DESTINATIONS',
          subtitle: 'Corporate offices and client showrooms crafted to endure.',
        },
        images: [],
        config: { categorySlug: 'commercial-interior', limit: 6, layout: 'grid' },
      },
    ]
  );

  // PROJECTS PAGE
  await upsertPageWithSections(
    {
      title: 'Projects',
      slug: 'projects',
      description: 'Completed architectural & interior projects across Home, Industrial, and Commercial practices',
      status: 'published',
      pageType: 'projects',
      isSystemPage: true,
      seo: {
        metaTitle: 'Projects | Featured Interior Projects | Prikshita Interiors',
        metaDescription: 'Browse our residential, industrial, and commercial interior case studies.',
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Projects Hero',
        isVisible: true,
        content: {
          eyebrow: 'SELECTED WORKS',
          headingLine1: 'IMPRESSIONS',
          headingLine2: 'THAT',
          headingLine2ItalicPrefix: 'T',
          headingLine3: 'ENDURE.',
          subtitle: 'An archive of residential sanctuaries, industrial plants, and landmark commercial destinations.',
        },
        images: [{ url: MEDIA.hero, alt: 'Portfolio Hero', role: 'background' }],
        config: { overlayOpacity: 0.45, fullHeight: false },
      },
      {
        sectionType: 'featured_projects',
        adminLabel: 'All Published Projects Grid',
        isVisible: true,
        content: {
          eyebrow: 'ARCHIVE',
          heading: 'FEATURED & COMPLETED WORKS',
          italicWord: 'COMPLETED',
          subtitle: 'Filter by discipline to inspect materials, specifications, and project photography.',
        },
        images: [],
        config: { featuredOnly: false, layout: 'grid', showFilters: true },
      },
    ]
  );

  // GALLERY PAGE
  await upsertPageWithSections(
    {
      title: 'Gallery',
      slug: 'gallery',
      description: 'Visual archive of interior photography across Home, Industrial, and Commercial spaces',
      status: 'published',
      pageType: 'gallery',
      isSystemPage: true,
      seo: {
        metaTitle: 'Gallery | Prikshita Interiors',
        metaDescription: 'Explore curated interior photography from our Home, Industrial, and Commercial commissions.',
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Gallery Hero',
        isVisible: true,
        content: {
          eyebrow: 'VISUAL INDEX',
          headingLine1: 'LIGHT.',
          headingLine2: 'TEXTURE.',
          headingLine2ItalicPrefix: 'T',
          headingLine3: 'FORM.',
          subtitle: 'Explore architectural details, material compositions, and finished environments.',
        },
        images: [{ url: MEDIA.materials, alt: 'Material Study', role: 'background' }],
        config: { overlayOpacity: 0.45, fullHeight: false },
      },
      {
        sectionType: 'gallery',
        adminLabel: 'Full Filterable Gallery',
        isVisible: true,
        content: {
          eyebrow: 'STUDIO ARCHIVE',
          heading: 'CURATED PHOTOGRAPHY',
          italicWord: 'PHOTOGRAPHY',
          subtitle: 'Filter seamlessly across Home, Industrial, and Commercial interiors.',
        },
        images: [],
        config: { limit: 50, showFilters: true, backgroundTheme: 'light' },
      },
    ]
  );

  // JOURNAL / STUDIO NOTES PAGE
  await upsertPageWithSections(
    {
      title: 'Journal',
      slug: 'journal',
      description: 'Architectural essays, material studies, and studio perspectives',
      status: 'published',
      pageType: 'journal',
      isSystemPage: false,
      seo: {
        metaTitle: 'Journal & Studio Notes | Prikshita Interiors',
        metaDescription: 'Material studies, spatial essays, and reflections from Prikshita Interiors.',
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Journal Hero',
        isVisible: true,
        content: {
          eyebrow: 'STUDIO JOURNAL',
          headingLine1: 'NOTES',
          headingLine2: 'FROM THE',
          headingLine2ItalicPrefix: 'F',
          headingLine3: 'STUDIO.',
          subtitle: 'Reflections on natural materials, industrial ergonomics, and restorative architecture.',
        },
        images: [{ url: MEDIA.materials, alt: 'Studio Journal', role: 'background' }],
        config: { overlayOpacity: 0.45, fullHeight: false },
      },
      {
        sectionType: 'journal_notes',
        adminLabel: 'Editorial Notes Strip',
        isVisible: true,
        content: {
          eyebrow: 'ESSAYS & STUDIES',
          heading: 'MATERIALITY & PRESENCE',
          italicWord: 'PRESENCE',
          notes: [
            {
              title: 'SPACES THAT BREATHE',
              excerpt: 'Designing interiors that invite slow living, gentle movement, mindful rituals, and intentional presence.',
              image: MEDIA.aboutBedroom,
              tag: 'Residential Philosophy',
            },
            {
              title: 'TEXTURES OF STILLNESS',
              excerpt: 'Why honed travertine, limewash plaster, and unbleached linen age with unmatched grace.',
              image: MEDIA.materials,
              tag: 'Material Study',
            },
            {
              title: 'LIGHT AS A MATERIAL',
              excerpt: 'Calibrating 2700K residential warmth and 500-lux glare-free industrial illumination.',
              image: MEDIA.industrial,
              tag: 'Lighting Craft',
            },
            {
              title: 'THE BEAUTY OF RESTRAINT',
              excerpt: 'Eliminating visual noise in executive workplaces and flagship hospitality lobbies.',
              image: MEDIA.commercial,
              tag: 'Commercial Architecture',
            },
          ],
        },
        images: [],
        config: { backgroundTheme: 'light' },
      },
    ]
  );

  // CONTACT PAGE
  await upsertPageWithSections(
    {
      title: 'Contact',
      slug: 'contact',
      description: 'Studio locations, phone numbers, WhatsApp, business hours, map, and consultation form',
      status: 'published',
      pageType: 'contact',
      isSystemPage: true,
      seo: {
        metaTitle: 'Contact Us | Prikshita Interiors',
        metaDescription: 'Reach our Noida Sector 7 design studio for Home, Industrial, and Commercial interior enquiries.',
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Contact Hero',
        isVisible: true,
        content: {
          eyebrow: 'GET IN TOUCH',
          headingLine1: 'START',
          headingLine2: 'YOUR',
          headingLine2ItalicPrefix: 'Y',
          headingLine3: 'PROJECT.',
          subtitle:
            'Visit our Noida design studio at 1st Floor, D 159, D Block, Sector 7, Noida or share your project brief for a tailored consultation.',
        },
        images: [{ url: MEDIA.hero, alt: 'Prikshita Interiors Studio', role: 'background' }],
        config: { overlayOpacity: 0.45, fullHeight: false },
      },
      {
        sectionType: 'contact_cta',
        adminLabel: 'Contact Details, Map & Form',
        isVisible: true,
        content: {
          eyebrow: 'CONTACT US',
          heading: "LET'S BEGIN A CONVERSATION",
          italicWord: 'CONVERSATION',
          subtitle:
            'Share your space dimensions, timeline, and vision. Every message is stored securely and reviewed directly by our studio leadership.',
          ctaLabel: 'SEND REQUEST',
        },
        images: [],
        config: { showForm: true, showFullContactDetails: true, showMap: true, backgroundTheme: 'light' },
      },
    ]
  );

  console.log('Seed completed successfully.');
  console.log(`Admin Login: ${adminEmail} / ${adminPassword}`);
  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
