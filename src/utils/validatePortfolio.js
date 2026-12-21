import { isValidHttpUrl } from './urlHelpers';

const DEFAULT_SECTIONS = {
  hero: true,
  about: true,
  aiPipeline: true,
  skills: true,
  experience: true,
  projects: true,
  education: true,
  certifications: true,
  achievements: false,
  services: true,
  opportunities: true,
  contact: true,
};

/**
 * Validates and normalizes portfolio.json data so missing optional fields,
 * empty arrays, or invalid URLs never crash the UI.
 */
export function validatePortfolioData(raw) {
  const warnings = [];
  const errors = [];

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    errors.push('portfolio.json must be a valid JSON object at the root.');
    return { valid: false, errors, warnings, data: null };
  }

  const profile = raw.profile && typeof raw.profile === 'object' ? raw.profile : {};
  if (!profile.fullName || typeof profile.fullName !== 'string') {
    warnings.push('Missing required field: profile.fullName');
  }
  if (!profile.designation || typeof profile.designation !== 'string') {
    warnings.push('Missing required field: profile.designation');
  }

  const settings = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
  const sections = { ...DEFAULT_SECTIONS, ...(settings.sections || {}) };

  const socialLinks = Array.isArray(raw.socialLinks)
    ? raw.socialLinks.filter((item) => item && typeof item === 'object').map((item) => {
        if (item.url && !isValidHttpUrl(item.url)) {
          warnings.push(`Invalid URL for social link "${item.name || item.id}": ${item.url}`);
          return { ...item, url: '' };
        }
        return item;
      })
    : [];

  const projectsObj = raw.projects && typeof raw.projects === 'object' ? raw.projects : {};
  const projectItems = Array.isArray(projectsObj.items)
    ? projectsObj.items.map((proj) => ({
        ...proj,
        technologies: Array.isArray(proj.technologies) ? proj.technologies : [],
        contributions: Array.isArray(proj.contributions) ? proj.contributions : [],
        githubUrl: isValidHttpUrl(proj.githubUrl) ? proj.githubUrl : '',
        demoUrl: isValidHttpUrl(proj.demoUrl) ? proj.demoUrl : '',
      }))
    : [];

  const certificationsObj =
    raw.certifications && typeof raw.certifications === 'object' ? raw.certifications : {};
  const certItems = Array.isArray(certificationsObj.items)
    ? certificationsObj.items.map((c) => ({
        ...c,
        credentialUrl: isValidHttpUrl(c.credentialUrl) ? c.credentialUrl : '',
      }))
    : [];

  const normalized = {
    settings: {
      siteTitle: settings.siteTitle || `${profile.fullName || 'Portfolio'} | ${profile.designation || ''}`,
      siteDescription: settings.siteDescription || '',
      keywords: settings.keywords || '',
      author: settings.author || profile.fullName || '',
      defaultTheme: settings.defaultTheme === 'light' ? 'light' : 'dark',
      theme: {
        primaryColor: settings.theme?.primaryColor || '#3b82f6',
        secondaryColor: settings.theme?.secondaryColor || '#a855f7',
        accentColor: settings.theme?.accentColor || '#00d4ff',
      },
      enableAnimations: settings.enableAnimations !== false,
      showResumeButton: settings.showResumeButton !== false,
      showSaveContactButton: settings.showSaveContactButton !== false,
      footerTagline: settings.footerTagline || '',
      copyright: settings.copyright || '',
      builtWithText: settings.builtWithText || 'Built with React, Vite & JSON',
      sections,
    },
    navigation: {
      desktop: Array.isArray(raw.navigation?.desktop) ? raw.navigation.desktop : [],
      drawer: Array.isArray(raw.navigation?.drawer) ? raw.navigation.drawer : [],
      bottomNav: Array.isArray(raw.navigation?.bottomNav) ? raw.navigation.bottomNav : [],
    },
    profile: {
      fullName: profile.fullName || 'Portfolio Owner',
      brandInitial: profile.brandInitial || (profile.fullName ? profile.fullName[0].toUpperCase() : 'P'),
      designation: profile.designation || '',
      roles: Array.isArray(profile.roles) ? profile.roles : [],
      tagline: profile.tagline || '',
      footerRole: profile.footerRole || profile.designation || '',
      headline: profile.headline || '',
      intro: profile.intro || '',
      availability: Boolean(profile.availability),
      availabilityText: profile.availabilityText || '',
      email: profile.email || '',
      phone: profile.phone || '',
      phoneRaw: profile.phoneRaw || profile.phone || '',
      whatsapp: profile.whatsapp || '',
      whatsappDefaultMessage: profile.whatsappDefaultMessage || 'Hello, I visited your portfolio.',
      emailDefaultSubject: profile.emailDefaultSubject || 'Portfolio Enquiry',
      location: profile.location || '',
      websiteUrl: isValidHttpUrl(profile.websiteUrl) ? profile.websiteUrl : '',
      profileImage: profile.profileImage || '',
      resumeFile: profile.resumeFile || '',
      resumeFileName: profile.resumeFileName || 'Resume.pdf',
      coreStack: Array.isArray(profile.coreStack) ? profile.coreStack : [],
      heroChips: Array.isArray(profile.heroChips) ? profile.heroChips : [],
    },
    socialLinks,
    about: {
      eyebrow: raw.about?.eyebrow || 'Profile',
      heading: raw.about?.heading || 'About',
      headingHighlight: raw.about?.headingHighlight || 'Me',
      paragraphs: Array.isArray(raw.about?.paragraphs) ? raw.about.paragraphs : [],
      stats: Array.isArray(raw.about?.stats) ? raw.about.stats : [],
      highlights: Array.isArray(raw.about?.highlights) ? raw.about.highlights : [],
      aiPipeline: raw.about?.aiPipeline || null,
    },
    skills: {
      eyebrow: raw.skills?.eyebrow || 'Capabilities',
      heading: raw.skills?.heading || 'Technical',
      headingHighlight: raw.skills?.headingHighlight || 'Skills',
      subtitle: raw.skills?.subtitle || '',
      categories: Array.isArray(raw.skills?.categories) ? raw.skills.categories : [],
    },
    experience: {
      eyebrow: raw.experience?.eyebrow || 'Career',
      heading: raw.experience?.heading || 'Professional',
      headingHighlight: raw.experience?.headingHighlight || 'Experience',
      items: Array.isArray(raw.experience?.items) ? raw.experience.items : [],
    },
    projects: {
      eyebrow: projectsObj.eyebrow || 'Work',
      heading: projectsObj.heading || 'Featured',
      headingHighlight: projectsObj.headingHighlight || 'Projects',
      subtitle: projectsObj.subtitle || '',
      items: projectItems,
    },
    education: {
      eyebrow: raw.education?.eyebrow || 'Academics',
      heading: raw.education?.heading || 'Edu',
      headingHighlight: raw.education?.headingHighlight || 'cation',
      items: Array.isArray(raw.education?.items) ? raw.education.items : [],
    },
    certifications: {
      eyebrow: certificationsObj.eyebrow || 'Credentials',
      heading: certificationsObj.heading || 'Certifi',
      headingHighlight: certificationsObj.headingHighlight || 'cations',
      items: certItems,
    },
    achievements: {
      eyebrow: raw.achievements?.eyebrow || 'Milestones',
      heading: raw.achievements?.heading || 'Achieve',
      headingHighlight: raw.achievements?.headingHighlight || 'ments',
      items: Array.isArray(raw.achievements?.items) ? raw.achievements.items : [],
    },
    services: {
      eyebrow: raw.services?.eyebrow || 'Freelancing',
      heading: raw.services?.heading || 'Services',
      headingHighlight: raw.services?.headingHighlight || '',
      subtitle: raw.services?.subtitle || '',
      items: Array.isArray(raw.services?.items) ? raw.services.items : [],
    },
    opportunities: {
      eyebrow: raw.opportunities?.eyebrow || 'Opportunities',
      heading: raw.opportunities?.heading || "Let's Build Something",
      headingHighlight: raw.opportunities?.headingHighlight || 'Together.',
      cards: Array.isArray(raw.opportunities?.cards) ? raw.opportunities.cards : [],
    },
    contact: {
      eyebrow: raw.contact?.eyebrow || 'Get in touch',
      heading: raw.contact?.heading || 'Contact',
      headingHighlight: raw.contact?.headingHighlight || 'Me',
      subtitle: raw.contact?.subtitle || '',
      formTitle: raw.contact?.formTitle || 'Send a Message',
      formNote: raw.contact?.formNote || '',
    },
  };

  if (import.meta.env.DEV && warnings.length > 0) {
    console.warn('[Portfolio JSON Validation Warnings]:', warnings);
  }

  return { valid: true, errors, warnings, data: normalized };
}
