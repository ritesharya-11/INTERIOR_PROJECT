import {
  HeroSection,
  AboutIntroSection,
  CompanyStorySection,
  RichContentSection,
  MarqueeBannerSection,
} from './HeroAndAboutSections';
import {
  ServicesOverviewSection,
  ServiceCategoryShowcaseSection,
  FeaturedProjectsSection,
} from './ServiceAndProjectSections';
import {
  WhyChooseUsSection,
  WorkingProcessSection,
  StatsSection,
  TestimonialsSection,
  ClientLogosSection,
  GallerySection,
  JournalNotesSection,
  TeamSection,
  ContactCtaSection,
} from './TrustAndGallerySections';

const SECTION_REGISTRY = {
  hero: HeroSection,
  about_intro: AboutIntroSection,
  company_story: CompanyStorySection,
  rich_content: RichContentSection,
  marquee_banner: MarqueeBannerSection,
  services_overview: ServicesOverviewSection,
  service_category_showcase: ServiceCategoryShowcaseSection,
  featured_projects: FeaturedProjectsSection,
  why_choose_us: WhyChooseUsSection,
  working_process: WorkingProcessSection,
  stats: StatsSection,
  testimonials: TestimonialsSection,
  client_logos: ClientLogosSection,
  gallery: GallerySection,
  journal_notes: JournalNotesSection,
  team: TeamSection,
  contact_cta: ContactCtaSection,
};

export default function SectionRenderer({ section, pageSlug }) {
  const Component = SECTION_REGISTRY[section.sectionType];
  if (!Component) return null;
  return <Component section={section} pageSlug={pageSlug} />;
}
