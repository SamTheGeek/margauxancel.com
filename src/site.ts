// Details that appear on every page. Change them once, here.
export const SITE_NAME = 'Margaux Ancel';
export const EMAIL = 'margauxmarieancel@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/margaux-ancel/';

// The travel pages, in the order used by the menu and the "Next" links.
export const COUNTRIES = [
  { label: 'Japan', href: '/japan/' },
  { label: 'Singapore', href: '/singapore/' },
  { label: 'Indonesia', href: '/indonesia/' },
  { label: 'France', href: '/france/' },
  { label: 'Denmark', href: '/copenhagen/' },
  { label: 'Italy', href: '/italy/' },
  { label: 'Canada', href: '/canada/' },
];

export const NAV = [
  { label: 'About', href: '/about-me/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Consulting', href: '/consulting-services/' },
  {
    label: 'Travel',
    href: '/travel/',
    children: COUNTRIES,
  },
  { label: 'Writing', href: '/writing/' },
  { label: 'Contact', href: '/contact/' },
];
