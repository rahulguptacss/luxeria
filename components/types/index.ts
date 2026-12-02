import data from '../data/data.json';

export interface LinkType {
  name: string;
  href: string;
}

export interface HeaderTopBar {
  address: string;
  email: string;
  email_href: string;
  hours: string;
}

export interface HeaderData {
  logo_text: string;
  logo: string;
  top_bar: HeaderTopBar;
  links: LinkType[];
  phone: string;
  phone_href: string;
  cta_text: string;
  cta_href: string;
  mobile_menu_aria: string;
  close_menu_aria: string;
}

export interface FooterBanner {
  eyebrow: string;
  title: string;
  title_highlight: string;
  whatsapp_text: string;
  whatsapp_href: string;
  cta_text: string;
  cta_href: string;
}

export interface FooterData {
  logo_text: string;
  logo: string;
  description: string;
  banner: FooterBanner;
  quick_links_title: string;
  contact_title: string;
  address: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  socials: LinkType[];
  copyright: string;
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroShowcaseCard {
  image: string;
  image_alt: string;
  badge: string;
  title: string;
  price: string;
  rating: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface HeroSectionData {
  id: string;
  eyebrow: string;
  title_start: string;
  title_highlight: string;
  description: string;
  background_image: string;
  background_alt: string;
  primary_cta_text: string;
  primary_cta_href: string;
  secondary_cta_text: string;
  secondary_cta_href: string;
  showcase_card: HeroShowcaseCard;
  metrics: HeroMetric[];
}

export interface AboutHighlight {
  icon: string;
  title: string;
}

export interface AboutSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  badge_icon: string;
  experience_years: string;
  experience_text: string;
  image: string;
  image_alt: string;
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export interface RoomSpec {
  icon: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  category: string;
  tag: string;
  title: string;
  price: string;
  rating: string;
  image: string;
  image_alt: string;
  description: string;
  perks: string[];
  specs: RoomSpec[];
}

export interface ServicesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  price_suffix: string;
  featured_badge: string;
  book_cta_text: string;
  book_cta_href: string;
  view_details_text: string;
  included_label: string;
  close_modal_aria: string;
  all_filter_label: string;
  filters: string[];
  items: ServiceItem[];
}

export interface WhyChooseItem {
  icon: string;
  title: string;
  description: string;
  highlight_note: string;
}

export interface WhyChooseUsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  badge_label: string;
  highlight_label: string;
  primary_image: string;
  primary_image_alt: string;
  secondary_image: string;
  secondary_image_alt: string;
  items: WhyChooseItem[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface TestimonialsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  autoplay_ms: number;
  prev_aria: string;
  next_aria: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  image: string;
  image_alt: string;
  badge_title: string;
  badge_subtitle: string;
  items: FaqItem[];
}

export interface ContactInfo {
  address_title: string;
  address: string;
  phone_title: string;
  phone: string;
  phone_href: string;
  email_title: string;
  email: string;
  email_href: string;
  hours_title: string;
  hours: string;
}

export interface ContactForm {
  form_title: string;
  form_subtitle: string;
  name_placeholder: string;
  email_placeholder: string;
  phone_placeholder: string;
  message_placeholder: string;
  submit_button: string;
  submit_loading: string;
  error_required: string;
  success_title: string;
  success_message: string;
  reset_button: string;
}

export interface ContactSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  info: ContactInfo;
  form: ContactForm;
}

export const siteJson = data;
export const common = data.common;
export const template = data.categories.Hospitality.templateComponents['template-1'];
export const pages = template.pages;
export const sections = template.sections;
