export interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string; description?: string }[];
}

export const primaryNavItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];
