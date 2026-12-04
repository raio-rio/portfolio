// -----------------------------------------------------------------------------
// Rio Espinosa — portfolio content.
// The profile and work below were migrated from rioespinosa.com.
// -----------------------------------------------------------------------------

export const site = {
  name: 'Rio Espinosa',
  title: 'Rio Espinosa — Full-stack developer & AI enthusiast',

  // Avatar is a square crop of the original public/portrait.jpg.
  avatar: '/images/rio-espinosa-avatar.jpg',
  avatarAlt: 'Portrait of Rio Espinosa',

  description:
    'Portfolio of Rio Espinosa, a full-stack developer and AI enthusiast in Manila, Philippines. He builds AI, automation, and full-stack products.',

  role: 'Full-stack developer & AI enthusiast',

  location: 'Manila, Philippines',
  email: 'contact@rioespinosa.com',

  url: 'https://www.rioespinosa.com',

  socials: [
    {
      label: 'LinkedIn',
      handle: '@rioespinosa02',
      href: 'https://www.linkedin.com/in/rioespinosa02/',
      icon: 'linkedin' as const,
    },
    {
      label: 'GitHub',
      handle: '@raio-rio',
      href: 'https://github.com/raio-rio/',
      icon: 'github' as const,
    },
  ],

  experience: [
    {
      role: 'Lead Developer',
      company: 'Speranza Innovations',
      period: '2025–2026',
    },
    {
      role: 'Software Developer',
      company: 'Lightweight Solutions',
      period: '2025',
    },
    {
      role: 'Data Science Intern',
      company: 'Arthaland Corporation',
      period: '2024',
    },
    {
      role: 'Software Developer',
      company: 'MinTech Automations',
      period: '2022–2023',
    },
  ],

  research: [
    {
      title: 'ProMorph',
      venue: 'ICIAC Japan · ACM',
      year: '2024',
      href: 'https://dl.acm.org/doi/10.1145/3655497.3655510',
    },
    {
      title: '1st Place, UST CS Research Colloquium',
      venue: 'University of Santo Tomas',
      year: '2024',
      href: null,
    },
  ],

  skills: ['Full-stack engineering', 'Applied AI', 'Automation'],
} as const;

export type Social = (typeof site.socials)[number];
