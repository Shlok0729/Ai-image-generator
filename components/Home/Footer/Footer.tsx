import React from 'react';
import { Github, Linkedin, Mail, MapPin, Twitter, LucideIcon } from 'lucide-react';

// Type definitions
interface SocialLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
}

interface FooterSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

interface NavLink {
  label: string;
  href: string;
}

interface ResourceLink extends NavLink {
  external?: boolean;
}

// Social link component with hover animations
const SocialLink: React.FC<SocialLinkProps> = ({ href, icon: Icon, label }) => (
  <a
    href={href}
    aria-label={label}
    className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Icon className="w-5 h-5" />
  </a>
);

// Footer section component for reusability
const FooterSection: React.FC<FooterSectionProps> = ({ 
  title, 
  children, 
  className = '' 
}) => (
  <div className={`space-y-4 ${className}`}>
    <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wider">
      {title}
    </h3>
    {children}
  </div>
);

// Main Footer component
const Footer: React.FC = () => {
  const currentYear: number = new Date().getFullYear();
  
  // Social links configuration
  const socialLinks: SocialLinkProps[] = [
    { href: 'https://github.com/Shlok0729', icon: Github, label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/shlokdesai07', icon: Linkedin, label: 'LinkedIn' },
    { href: 'mailto:shlokdesai20@gmail.com', icon: Mail, label: 'Email' },
  ];

  // Navigation links
  const navLinks: NavLink[] = [
    { label: 'About', href: '#about' },
  ];

  // Resources links
  const resourceLinks: ResourceLink[] = [
    { label: 'GitHub Repos', href: 'https://github.com/Shlok0729?tab=repositories', external: true },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-950 via-black to-gray-950 pt-16 pb-8 border-t border-gray-800/50">
      {/* Decorative gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-gray-800/50">
          
          {/* Brand section */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                Shlok Desai
              </h2>
              <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                Full-stack developer passionate about building innovative solutions and creating seamless user experiences.
              </p>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>India</span>
              </div>
            </div>
          </div>

          {/* Navigation section */}
          <FooterSection title="Navigation" className="lg:col-span-1">
            <ul className="space-y-3">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm hover:pl-2"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </FooterSection>

          {/* Resources section */}
          <FooterSection title="Resources" className="lg:col-span-1">
            <ul className="space-y-3">
              {resourceLinks.map(({ label, href, external = false }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm hover:pl-2"
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </FooterSection>

          {/* Social & Contact section */}
          <FooterSection title="Connect" className="lg:col-span-1">
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <SocialLink key={link.label} {...link} />
              ))}
            </div>
            <p className="text-gray-500 text-xs mt-4">
              Available for collaborations
            </p>
          </FooterSection>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8">
          <p className="text-gray-500 text-sm">
            © {currentYear} Shlok Desai. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="text-gray-500 hover:text-gray-400 text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="text-gray-500 hover:text-gray-400 text-xs transition-colors">
              Terms of Service
            </a>
            <a href="#sitemap" className="text-gray-500 hover:text-gray-400 text-xs transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;