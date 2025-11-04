
export interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  category: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface NavbarProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (value: boolean) => void;
  activeSection: string;
}