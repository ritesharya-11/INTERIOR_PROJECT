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
import { buildSubcategoriesSeed } from './subcategoriesData.js';

const MEDIA = {
  hero: '/uploads/seed/hero-luxury-living.jpg',
  heroSwiperCorporates: '/uploads/seed/hero-swiper-corporates.jpg',
  heroSwiperIndustrial: '/uploads/seed/hero-swiper-industrial.jpg',
  heroSwiperResidential: '/uploads/seed/hero-swiper-residential.jpg',
  heroSwiperRenovation: '/uploads/seed/hero-swiper-renovation.jpg',
  livingRoomShowcase: '/uploads/seed/living-room-showcase.jpg',
  renovationElectrical: '/uploads/seed/renovation-electrical-upgrade.jpg',
  renovationSpatial: '/uploads/seed/renovation-spatial-remodel.jpg',
  renovationKitchen: '/uploads/seed/renovation-kitchen-upgrade.jpg',
  aboutBedroom: '/uploads/seed/about-sanctuary-bedroom.jpg',
  homeDining: '/uploads/seed/home-kitchen-dining.jpg',
  industrial: '/uploads/seed/industrial-facility-interior.jpg',
  commercial: '/uploads/seed/commercial-hospitality-office.jpg',
  corporateBoardroom: '/uploads/seed/corporate-executive-boardroom.jpg',
  residentialBathStudy: '/uploads/seed/residential-bath-study.jpg',
  beforeCorporate: '/uploads/seed/before-corporate-shell.jpg',
  beforeIndustrial: '/uploads/seed/before-industrial-shell.jpg',
  beforeResidential: '/uploads/seed/before-residential-shell.jpg',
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
          'Prikshita Interiors is an architectural and interior design studio crafting refined residential, corporate, and industrial spaces defined by clarity, craft, and timeless poise.',
        copyrightText: '© 2026 Prikshita Interiors. All rights reserved.',
        marqueeText: 'THOUGHTFUL DESIGN · TIMELESS SPACES',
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
          whatsappNumber: '+918651480201',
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
          youtube: 'https://youtube.com/@prikshitainteriors',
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
          {
            label: 'PROJECTS',
            url: '/projects',
            pageSlug: 'projects',
            order: 1,
            isVisible: true,
          },
          {
            label: 'SERVICES',
            url: '/services',
            pageSlug: 'services',
            order: 2,
            isVisible: true,
            children: [
              { label: 'Corporate Interior', url: '/services/commercial-interior', order: 0, isVisible: true },
              { label: 'Industrial Interior', url: '/services/industrial-interior', order: 1, isVisible: true },
              { label: 'Residential Interior', url: '/services/home-interior', order: 2, isVisible: true },
              { label: 'Renovation', url: '/services/renovation', order: 3, isVisible: true },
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
          { label: 'CORPORATE INTERIOR', url: '/services/commercial-interior', order: 0, isVisible: true },
          { label: 'INDUSTRIAL INTERIOR', url: '/services/industrial-interior', order: 1, isVisible: true },
          { label: 'RESIDENTIAL INTERIOR', url: '/services/home-interior', order: 2, isVisible: true },
          { label: 'RENOVATION', url: '/services/renovation', order: 3, isVisible: true },
        ],
      },
    },
    { upsert: true }
  );

  // 4. Service Categories (Corporate, Industrial, Residential)
  const categoriesData = [
    {
      name: 'Corporate Interior',
      slug: 'commercial-interior',
      tagline: 'Architectural Identity for Executive Workplaces & Headquarters',
      description:
        'Strategic corporate environments across executive offices, boardrooms, reception lobbies, CEO cabins, co-working spaces, training rooms, and cafeterias.',
      bannerImage: MEDIA.commercial,
      icon: 'building',
      order: 0,
      isPublished: true,
      seo: {
        metaTitle: 'Corporate Interior Design | Prikshita Interiors',
        metaDescription:
          'Corporate offices, executive cabins, boardrooms, co-working spaces, and workplace interiors crafted by Prikshita Interiors.',
      },
    },
    {
      name: 'Industrial Interior',
      slug: 'industrial-interior',
      tagline: 'Precision-Engineered Factory, Production & Logistics Environments',
      description:
        'High-efficiency industrial interiors spanning factory offices, manufacturing floors, warehouses, control rooms, QC labs, break rooms, and canteens.',
      bannerImage: MEDIA.industrial,
      icon: 'factory',
      order: 1,
      isPublished: true,
      seo: {
        metaTitle: 'Industrial Interior Design | Prikshita Interiors',
        metaDescription:
          'Factory offices, manufacturing units, warehouses, laboratories, QC rooms, and industrial facility interiors.',
      },
    },
    {
      name: 'Residential Interior',
      slug: 'home-interior',
      tagline: 'Sanctuaries of Warmth, Tactility & Quiet Elegance',
      description:
        'Tailored residential environments spanning bespoke living rooms, master bedrooms, modular kitchens, dining rooms, bathrooms, studies, pooja rooms, terraces, and full turnkey homes.',
      bannerImage: MEDIA.homeDining,
      icon: 'home',
      order: 2,
      isPublished: true,
      seo: {
        metaTitle: 'Residential Interior Design | Prikshita Interiors',
        metaDescription:
          'Bespoke residential interiors, modular kitchens, bedrooms, living rooms, and complete home interiors.',
      },
    },
    {
      name: 'Renovation',
      slug: 'renovation',
      tagline: 'Architectural Upgrades, Refurbishment & MEP Modernization',
      description:
        'Comprehensive interior renovation, electrical modernization, spatial reconfiguration, and turnkey finish upgrades across residential, corporate, and industrial spaces.',
      bannerImage: MEDIA.heroSwiperRenovation,
      icon: 'wrench',
      order: 3,
      isPublished: true,
      seo: {
        metaTitle: 'Renovation Services | Prikshita Interiors',
        metaDescription:
          'Turnkey interior renovation, electrical rewiring, load upgrades, and spatial remodeling by Prikshita Interiors.',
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
      status: 'completed',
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
      status: 'completed',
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
      status: 'completed',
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
      status: 'completed',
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
    {
      title: 'The Solitaire Sky Penthouse',
      slug: 'the-solitaire-sky-penthouse',
      category: categoryMap['home-interior']._id,
      shortDescription:
        'Currently in bespoke millwork execution — a 6,400 sq.ft duplex sky residence uniting bookmatched travertine, bronze joinery, and private terrace pavilions.',
      description:
        'Now in advanced turnkey fit-out, The Solitaire Sky Penthouse pairs double-height limewash walls with custom white-oak architectural paneling, hidden pocket doors, and circadian warm-dim architectural lighting.',
      location: 'Sector 44, Noida',
      completionDate: 'December 2025',
      status: 'completed',
      clientName: 'Private Residence Commission',
      areaSize: '6,400 sq.ft',
      mainImage: MEDIA.heroSwiperResidential,
      gallery: [
        { url: MEDIA.heroSwiperResidential, caption: 'Double-Height Living Salon' },
        { url: MEDIA.residentialBathStudy, caption: 'Private Study & Stone Bath' },
      ],
      materialsUsed: ['Bookmatched Roman Travertine', 'White Oak Veneer', 'Burnished Bronze', 'Mineral Plaster'],
      specifications: [
        { label: 'Scope', value: 'Complete Turnkey Interior & Terrace Pavilion' },
      ],
      isFeatured: true,
      isPublished: true,
      order: 4,
      seo: {
        metaTitle: 'The Solitaire Sky Penthouse | Residential Project | Prikshita Interiors',
        metaDescription: 'Luxury duplex penthouse interior in Noida by Prikshita Interiors.',
      },
    },
    {
      title: 'Meridian Corporate Hub Wing B',
      slug: 'meridian-corporate-hub-wing-b',
      category: categoryMap['commercial-interior']._id,
      shortDescription:
        'A 28,000 sq.ft corporate floor-plate featuring acoustic executive boardrooms, collaborative townhall spaces, and biophilic lounges.',
      description:
        'Engineered with integrated MEP coordination and acoustic timber ceilings, Meridian Corporate Hub Wing B pairs modular glass pods with warm walnut executive suites.',
      location: 'Udyog Vihar Phase II, Gurugram',
      completionDate: 'February 2026',
      status: 'completed',
      clientName: 'Meridian Advisory Group',
      areaSize: '28,000 sq.ft',
      mainImage: MEDIA.corporateBoardroom,
      gallery: [
        { url: MEDIA.corporateBoardroom, caption: 'Executive Boardroom Acoustic Timber Shell' },
        { url: MEDIA.beforeCorporate, caption: 'Bare Shell Pre-Fitout Survey' },
      ],
      materialsUsed: ['Smoked Walnut Acoustic Slats', 'Double-Glazed Switchable Glass', 'Brushed Steel', 'Bouclé Contract Seating'],
      specifications: [
        { label: 'Workstations', value: '210 Ergonomic Bays + 6 Boardrooms' },
      ],
      isFeatured: false,
      isPublished: true,
      order: 5,
      seo: {
        metaTitle: 'Meridian Corporate Hub Wing B | Corporate Project | Prikshita Interiors',
        metaDescription: '28,000 sq.ft corporate interior project in Gurugram.',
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

  // 6. Services / Subcategories across Corporate, Industrial & Residential
  const LEGACY_SEED_SLUGS = [
    'bespoke-living-salons',
    'modular-kitchens-dining',
    'master-suites-wardrobes',
    'factory-interiors-flooring',
    'industrial-workstations-partitions-storage',
    'industrial-lighting-systems',
    'corporate-offices-executive-suites',
    'showrooms-hotels-restaurants',
    'healthcare-wellness-interiors',
  ];
  await Service.deleteMany({ slug: { $in: LEGACY_SEED_SLUGS } });

  const servicesData = buildSubcategoriesSeed({ categoryMap, projectMap, MEDIA });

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
          eyebrow: 'PRIKSHITA INTERIORS',
          headingLine1: 'Architecture for',
          headingLine2: 'Modern Workplaces',
          headingLine2ItalicPrefix: 'M',
          headingLine3: 'Spaces.',
          subtitle:
            'Thoughtful interior design and turnkey execution for corporate offices, industrial facilities, and modern homes.',
          primaryCtaLabel: 'Explore Corporate Work',
          primaryCtaLink: '/projects?category=commercial-interior',
          secondaryCtaLabel: 'Our Services',
          secondaryCtaLink: '/services',
          slides: [
            {
              category: 'corporate',
              indicatorLabel: 'Corporates',
              headingLine1: 'Architecture for',
              headingLine2: 'Modern Workplaces',
              heading: 'Architecture for Modern Workplaces',
              subtitle: 'Executive offices, boardrooms, and refined commercial environments.',
              description:
                'Designed with purpose to inspire focus, collaboration, and lasting brand presence.',
              primaryCtaLabel: 'Explore Corporate Work',
              primaryCtaLink: '/projects?category=commercial-interior',
            },
            {
              category: 'industrial',
              indicatorLabel: 'Industrial',
              headingLine1: 'Precision Built for',
              headingLine2: 'Industrial Scale',
              heading: 'Precision Built for Industrial Scale',
              subtitle: 'Manufacturing bays, warehouses, and functional plant workspaces.',
              description:
                'Thoughtful space planning and durable materials engineered for seamless daily operations.',
              primaryCtaLabel: 'Explore Industrial Work',
              primaryCtaLink: '/projects?category=industrial-interior',
            },
            {
              category: 'residential',
              indicatorLabel: 'Residential',
              headingLine1: 'Timeless Living,',
              headingLine2: 'Tailored to You',
              heading: 'Timeless Living, Tailored to You',
              subtitle: 'Private residences, bespoke kitchens, and restorative living spaces.',
              description:
                'Where natural materials, calm light, and everyday comfort come together.',
              primaryCtaLabel: 'Explore Residential Work',
              primaryCtaLink: '/projects?category=home-interior',
            },
            {
              category: 'renovation',
              indicatorLabel: 'Renovation',
              headingLine1: 'Spaces Transformed,',
              headingLine2: 'Craft Reimagined',
              heading: 'Spaces Transformed, Craft Reimagined',
              subtitle: 'Architectural remodeling, electrical upgrades, and complete interior renewal.',
              description:
                'Revitalizing existing environments with modern style, function, and lasting value.',
              primaryCtaLabel: 'Explore Renovation',
              primaryCtaLink: '/services/renovation',
            },
          ],
        },
        images: [
          {
            url: MEDIA.heroSwiperCorporates,
            alt: 'Corporate interiors — executive offices, boardrooms, and refined reception lobbies',
            caption: 'Corporates',
            role: 'slide',
          },
          {
            url: MEDIA.heroSwiperIndustrial,
            alt: 'Industrial interiors — precision manufacturing bays, warehouses, and glass control offices',
            caption: 'Industrial',
            role: 'slide',
          },
          {
            url: MEDIA.heroSwiperResidential,
            alt: 'Residential interiors — luxury homes, living rooms, bedrooms, and modular kitchens',
            caption: 'Residential',
            role: 'slide',
          },
          {
            url: MEDIA.heroSwiperRenovation,
            alt: 'Renovation services — before and after architectural interior transformation',
            caption: 'Renovation',
            role: 'slide',
          },
        ],
        config: { overlayOpacity: 0.45, fullHeight: true, autoPlayInterval: 4500 },
      },
      {
        sectionType: 'about_intro',
        adminLabel: 'About Introduction',
        isVisible: true,
        content: {
          eyebrow: 'ABOUT PRIKSHITA',
          heading: 'DESIGNED WITH PURPOSE. DEFINED BY EXCELLENCE.',
          italicWord: 'EXCELLENCE',
          body: 'At Prikshita Interiors, we believe every space tells a story. Across residences, corporate headquarters, and industrial facilities, our studio pairs spatial clarity with honest materials to create interiors that feel effortless and endure with grace.',
          ctaLabel: 'OUR STORY',
          ctaLink: '/about',
        },
        images: [
          { url: MEDIA.aboutBedroom, alt: 'Modern bedroom interior', role: 'primary' },
          { url: MEDIA.materials, alt: 'Natural stone and wood finishes', role: 'secondary' },
        ],
        config: { backgroundTheme: 'light' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Home Interior Practice',
        isVisible: true,
        content: {
          eyebrow: '',
          heading: 'RESIDENTIAL INTERIORS',
          italicWord: 'INTERIORS',
          subtitle:
            'Serene living rooms, private suites, and modular kitchens shaped around personal comfort and quiet luxury.',
          ctaLabel: 'EXPLORE HOME INTERIORS',
          ctaLink: '/services/home-interior',
        },
        images: [{ url: MEDIA.homeDining, alt: 'Residential dining interior', role: 'banner' }],
        config: { categorySlug: 'home-interior', limit: 3, backgroundTheme: 'warm' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Industrial Interior Practice',
        isVisible: true,
        content: {
          eyebrow: '',
          heading: 'INDUSTRIAL INTERIORS',
          italicWord: 'INTERIORS',
          subtitle:
            'High-efficiency factory offices, warehouses, and production facilities engineered for safety, clarity, and workflow.',
          ctaLabel: 'EXPLORE INDUSTRIAL INTERIORS',
          ctaLink: '/services/industrial-interior',
        },
        images: [{ url: MEDIA.industrial, alt: 'Modern industrial interior', role: 'banner' }],
        config: { categorySlug: 'industrial-interior', limit: 3, backgroundTheme: 'light' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Commercial Interior Practice',
        isVisible: true,
        content: {
          eyebrow: '',
          heading: 'CORPORATE INTERIORS',
          italicWord: 'INTERIORS',
          subtitle:
            'Executive cabins, collaborative studios, and welcoming reception lobbies that reflect your brand’s stature.',
          ctaLabel: 'EXPLORE CORPORATE INTERIORS',
          ctaLink: '/services/commercial-interior',
        },
        images: [{ url: MEDIA.commercial, alt: 'Corporate office lobby', role: 'banner' }],
        config: { categorySlug: 'commercial-interior', limit: 3, backgroundTheme: 'warm' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Renovation Practice',
        isVisible: true,
        content: {
          eyebrow: '',
          heading: 'RENOVATION',
          italicWord: 'RENOVATION',
          subtitle:
            'Certified electrical modernization, safe rewiring, DB upgrades, and full interior refurbishment tailored to your space.',
          ctaLabel: 'EXPLORE RENOVATION',
          ctaLink: '/services/renovation',
        },
        images: [
          {
            url: MEDIA.heroSwiperRenovation,
            alt: 'Before and after interior renovation showcase',
            role: 'banner',
          },
          {
            url: MEDIA.renovationSpatial,
            alt: 'Travertine flooring, fluted walnut paneling, steel-glass partitioning, and recessed coffer ceiling upgrades.',
            caption: 'Spatial & Structural Remodeling',
            role: 'banner',
          },
          {
            url: MEDIA.renovationKitchen,
            alt: 'Bookmatched stone counters, warm oak cabinetry, and integrated under-cabinet architectural lighting.',
            caption: 'Modular & Surface Refurbishment',
            role: 'banner',
          },
        ],
        config: { categorySlug: 'renovation', limit: 3, backgroundTheme: 'light' },
      },
      {
        sectionType: 'featured_projects',
        adminLabel: 'Featured Projects Showcase',
        isVisible: true,
        content: {
          eyebrow: 'SELECTED PORTFOLIO',
          heading: 'ARCHITECTURE THAT INSPIRES. INTERIORS THAT ENDURE.',
          italicWord: 'ENDURE',
          subtitle:
            'A curated archive of realized corporate workplaces, precision facilities, and private homes.',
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
          eyebrow: 'OUR EXPERTISE',
          heading: 'THOUGHTFUL DESIGN. TIMELESS SPACES.',
          italicWord: 'TIMELESS',
          subtitle:
            'From spatial strategy to turnkey execution, every discipline is unified under one roof.',
          ctaLabel: 'SCHEDULE A CONSULTATION',
          ctaLink: '/contact',
          footerNote: 'Guided by architectural rigor, transparent execution, and enduring craft.',
          cards: [
            {
              number: '01',
              title: 'RESIDENTIAL INTERIORS',
              description:
                'Custom homes, living salons, bedrooms, and bespoke modular kitchens tailored to your lifestyle.',
              image: MEDIA.homeDining,
              link: '/services/home-interior',
              meta: 'Private Living',
            },
            {
              number: '02',
              title: 'INDUSTRIAL INTERIORS',
              description:
                'Production floors, warehouses, control rooms, and resilient layouts built for operational flow.',
              image: MEDIA.industrial,
              link: '/services/industrial-interior',
              meta: 'Facility Planning',
            },
            {
              number: '03',
              title: 'CORPORATE INTERIORS',
              description:
                'Executive suites, boardrooms, open workstations, and hospitality-grade reception lobbies.',
              image: MEDIA.commercial,
              link: '/services/commercial-interior',
              meta: 'Workplace Design',
            },
            {
              number: '04',
              title: 'TURNKEY EXECUTION',
              description:
                'Material curation, MEP engineering, site supervision, and seamless project handover.',
              image: MEDIA.materials,
              link: '/services',
              meta: 'End-to-End Delivery',
            },
          ],
        },
        images: [{ url: MEDIA.hero, alt: 'Prikshita Interiors studio', role: 'background' }],
        config: { backgroundTheme: 'warm' },
      },
      {
        sectionType: 'why_choose_us',
        adminLabel: 'Why Choose Us',
        isVisible: true,
        content: {
          eyebrow: 'THE PRIKSHITA PROMISE',
          heading: 'WHY DISCERNING CLIENTS TRUST US',
          italicWord: 'TRUST',
          subtitle:
            'Every space tells a story—ours is built on clarity, craftsmanship, and accountability.',
          items: [
            {
              number: '01',
              title: 'Curated Materiality',
              description:
                'Handpicked natural stone, seasoned timber, and architectural hardware chosen for lasting beauty.',
            },
            {
              number: '02',
              title: 'Unified Engineering',
              description:
                'Interior design, lighting, electrical, and civil planning coordinated seamlessly by one team.',
            },
            {
              number: '03',
              title: 'Transparent Milestones',
              description:
                'Clear schedules, structured budgets, and attentive progress updates from brief to completion.',
            },
            {
              number: '04',
              title: 'Precision Execution',
              description:
                'Dedicated site supervision ensuring every joint, finish, and proportion meets studio standards.',
            },
          ],
        },
        images: [{ url: MEDIA.materials, alt: 'Interior material selection', role: 'accent' }],
        config: { backgroundTheme: 'light' },
      },
      {
        sectionType: 'working_process',
        adminLabel: 'Working Process',
        isVisible: true,
        content: {
          eyebrow: 'OUR PROCESS',
          heading: 'FROM VISION TO HANDOVER',
          italicWord: 'HANDOVER',
          subtitle:
            'A disciplined four-stage approach that keeps design effortless and delivery predictable.',
          steps: [
            {
              stepNumber: '01',
              title: 'Discovery & Brief',
              duration: 'Stage 01',
              description:
                'Listening to your vision, evaluating site dimensions, and defining scope and budget.',
            },
            {
              stepNumber: '02',
              title: 'Design & 3D Visualization',
              duration: 'Stage 02',
              description:
                'Translating concepts into refined layouts, material palettes, and realistic 3D views.',
            },
            {
              stepNumber: '03',
              title: 'Technical Fit-Out',
              duration: 'Stage 03',
              description:
                'Coordinated fabrication, MEP integration, and skilled site craftsmanship.',
            },
            {
              stepNumber: '04',
              title: 'Styling & Handover',
              duration: 'Stage 04',
              description:
                'Detailed quality review, finishing touches, and a ready-to-live-in handover.',
            },
          ],
        },
        images: [],
        config: { backgroundTheme: 'warm' },
      },
      {
        sectionType: 'testimonials',
        adminLabel: 'Client Testimonials',
        isVisible: true,
        content: {
          eyebrow: 'CLIENT PERSPECTIVES',
          heading: 'WORDS FROM OUR CLIENTS',
          italicWord: 'CLIENTS',
          subtitle:
            'Reflections from homeowners, corporate executives, and industrial leaders we have partnered with.',
        },
        images: [],
        config: { limit: 6, backgroundTheme: 'light' },
      },
      {
        sectionType: 'client_logos',
        adminLabel: 'Client & Partner Logos',
        isVisible: true,
        content: {
          eyebrow: 'TRUSTED PARTNERSHIPS',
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
          eyebrow: 'VISUAL MONOGRAPH',
          heading: 'INSIDE OUR COMPLETED SPACES',
          italicWord: 'SPACES',
          subtitle:
            'Studies in proportion, natural light, and material craft across our completed works.',
          ctaLabel: 'EXPLORE FULL GALLERY',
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
          eyebrow: 'PRIVATE CONSULTATION',
          heading: "LET'S SHAPE YOUR NEXT SPACE",
          italicWord: 'SPACE',
          subtitle:
            'Share your vision for a corporate office, industrial facility, or private residence. Our studio team will guide you from concept to completion.',
          ctaLabel: 'REQUEST CONSULTATION',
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
          eyebrow: 'PRACTICE 03',
          heading: 'RESIDENTIAL INTERIOR',
          italicWord: 'RESIDENTIAL',
          subtitle: 'Living rooms, bedrooms, modular kitchens, dining, bathrooms, studies, pooja rooms & complete turnkey homes.',
          ctaLabel: 'VIEW ALL RESIDENTIAL SERVICES',
          ctaLink: '/services/home-interior',
        },
        images: [{ url: MEDIA.homeDining, alt: 'Residential Interior', role: 'banner' }],
        config: { categorySlug: 'home-interior', limit: 20, backgroundTheme: 'light' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Industrial Interior Section',
        isVisible: true,
        content: {
          eyebrow: 'PRACTICE 02',
          heading: 'INDUSTRIAL INTERIOR',
          italicWord: 'INDUSTRIAL',
          subtitle: 'Factory offices, manufacturing units, warehouses, production floors, control rooms, QC labs & canteens.',
          ctaLabel: 'VIEW ALL INDUSTRIAL SERVICES',
          ctaLink: '/services/industrial-interior',
        },
        images: [{ url: MEDIA.industrial, alt: 'Industrial Interior', role: 'banner' }],
        config: { categorySlug: 'industrial-interior', limit: 20, backgroundTheme: 'warm' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Commercial Interior Section',
        isVisible: true,
        content: {
          eyebrow: 'PRACTICE 01',
          heading: 'CORPORATE INTERIOR',
          italicWord: 'CORPORATE',
          subtitle: 'Corporate offices, receptions, CEO cabins, boardrooms, workstations, co-working, cafeterias & training rooms.',
          ctaLabel: 'VIEW ALL CORPORATE SERVICES',
          ctaLink: '/services/commercial-interior',
        },
        images: [{ url: MEDIA.commercial, alt: 'Corporate Interior', role: 'banner' }],
        config: { categorySlug: 'commercial-interior', limit: 20, backgroundTheme: 'light' },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Renovation Section',
        isVisible: true,
        content: {
          eyebrow: 'PRACTICE 04',
          heading: 'RENOVATION',
          italicWord: 'RENOVATION',
          subtitle: 'Electrical upgrades, safe rewiring, DB panel modernization, architectural remodeling & turnkey finishes.',
          ctaLabel: 'VIEW ALL RENOVATION SERVICES',
          ctaLink: '/services/renovation',
        },
        images: [
          { url: MEDIA.heroSwiperRenovation, alt: 'Renovation Services', role: 'banner' },
          {
            url: MEDIA.renovationSpatial,
            alt: 'Travertine flooring, fluted walnut paneling, steel-glass partitioning, and recessed coffer ceiling upgrades.',
            caption: 'Spatial & Structural Remodeling',
            role: 'banner',
          },
          {
            url: MEDIA.renovationKitchen,
            alt: 'Bookmatched stone counters, warm oak cabinetry, and integrated under-cabinet architectural lighting.',
            caption: 'Modular & Surface Refurbishment',
            role: 'banner',
          },
        ],
        config: { categorySlug: 'renovation', limit: 20, backgroundTheme: 'warm' },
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
        config: { categorySlug: 'home-interior', limit: 20, backgroundTheme: 'light' },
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
        config: { categorySlug: 'industrial-interior', limit: 20, backgroundTheme: 'light' },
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
        config: { categorySlug: 'commercial-interior', limit: 20, backgroundTheme: 'light' },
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

  await upsertPageWithSections(
    {
      title: 'Renovation',
      slug: 'renovation',
      description: 'Architectural Renovation, Electrical Modernization & Turnkey Interior Upgrades',
      status: 'published',
      pageType: 'service_category',
      isSystemPage: true,
      seo: {
        metaTitle: 'Renovation & Electrical Modernization | Prikshita Interiors',
        metaDescription: 'Interior renovation, electrical rewiring, distribution upgrades, and turnkey remodeling by Prikshita Interiors.',
        ogImage: MEDIA.materials,
      },
    },
    [
      {
        sectionType: 'hero',
        adminLabel: 'Renovation Hero',
        isVisible: true,
        content: {
          eyebrow: 'RENOVATION PRACTICE',
          headingLine1: 'SPACES',
          headingLine2: 'RENEWED WITH',
          headingLine2ItalicPrefix: 'R',
          headingLine3: 'PRECISION.',
          subtitle:
            'Electrical modernization, compliant rewiring, spatial reconfiguration, and architectural finish upgrades executed seamlessly.',
          primaryCtaLabel: 'REQUEST SITE AUDIT',
          primaryCtaLink: '/contact',
        },
        images: [{ url: MEDIA.heroSwiperRenovation, alt: 'Architectural Renovation Practice', role: 'background' }],
        config: { overlayOpacity: 0.45, fullHeight: false },
      },
      {
        sectionType: 'service_category_showcase',
        adminLabel: 'Renovation Services List',
        isVisible: true,
        content: {
          eyebrow: 'RENOVATION CAPABILITIES',
          heading: 'TECHNICAL & ARCHITECTURAL UPGRADES',
          italicWord: 'ARCHITECTURAL',
          subtitle: 'Engineered MEP safety, electrical upgrades, and refined surfaces built to enduring standards.',
        },
        images: [],
        config: { categorySlug: 'renovation', limit: 20, backgroundTheme: 'light' },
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
          eyebrow: '',
          headingLine1: 'IMPRESSIONS',
          headingLine2: 'THAT',
          headingLine2ItalicPrefix: '',
          headingLine3: 'ENDURE.',
          subtitle: 'Realized residential sanctuaries, executive workplaces, and precision industrial environments crafted with enduring architectural rigor.',
        },
        images: [{ url: MEDIA.hero, alt: 'Portfolio Hero', role: 'background' }],
        config: { overlayOpacity: 0.55, fullHeight: false },
      },
      {
        sectionType: 'featured_projects',
        adminLabel: 'All Published Projects Grid',
        isVisible: true,
        content: {
          eyebrow: 'ARCHITECTURAL ARCHIVE',
          heading: 'FEATURED & COMPLETED WORKS',
          italicWord: 'COMPLETED',
          subtitle: 'Filter by discipline or search commissions to inspect materiality, built specifications, and project photography.',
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
          eyebrow: '',
          headingLine1: 'LIGHT.',
          headingLine2: 'TEXTURE.',
          headingLine2ItalicPrefix: '',
          headingLine3: 'FORM.',
          subtitle: 'Architectural details, curated material compositions, and completed residential, corporate, and industrial interiors.',
        },
        images: [{ url: MEDIA.materials, alt: 'Material Study', role: 'background' }],
        config: { overlayOpacity: 0.55, fullHeight: false },
      },
      {
        sectionType: 'gallery',
        adminLabel: 'Full Filterable Gallery',
        isVisible: true,
        content: {
          eyebrow: 'STUDIO ARCHIVE',
          heading: 'CURATED PHOTOGRAPHY',
          italicWord: 'PHOTOGRAPHY',
          subtitle: 'Explore completed photography across residential sanctuaries, corporate workplaces, and industrial environments.',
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
          eyebrow: '',
          headingLine1: 'START',
          headingLine2: 'YOUR',
          headingLine2ItalicPrefix: '',
          headingLine3: 'PROJECT.',
          subtitle:
            'Visit our Noida design studio at 1st Floor, D 159, D Block, Sector 7, Noida or share your project brief for a tailored consultation.',
        },
        images: [{ url: MEDIA.hero, alt: 'Prikshita Interiors Studio', role: 'background' }],
        config: { overlayOpacity: 0.55, fullHeight: false },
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
