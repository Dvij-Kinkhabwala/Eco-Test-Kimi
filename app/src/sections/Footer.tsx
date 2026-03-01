import { Link } from 'react-router-dom';
import { Leaf, Linkedin, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const navigationLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'About Us', href: '/about' },
    { name: 'Partnerships', href: '/partnerships' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Cookie Settings', href: '#' },
    { name: 'Quality Assurance', href: '#' },
    { name: 'Lab Certifications', href: '#' },
    { name: 'Sitemap', href: '#' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Leaf className="w-8 h-8 text-eco-accent" />
              <span className="text-2xl font-display font-bold">EcoFertile</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Leading the global transformation of agriculture through soil-first
              Bio-solution innovation. Regenerating the foundation of life, one
              field at a time.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-eco-primary hover:text-white transition-all duration-300"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6">
              Legal & Transparency
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6">
              Contact
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>Bengaluru, KA, India</li>
              <li>partnerships@ecofertile.com</li>
              <li>+91 80 XXXX XXXX</li>
            </ul>
            <div className="mt-6">
              <Link
                to="/partnerships"
                className="inline-flex items-center gap-2 text-eco-accent hover:text-white transition-colors text-sm font-medium"
              >
                Get in Touch
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              &copy; 2025 EcoFertile Agrotech Private Limited. All rights reserved.
            </p>
            <div className="flex gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-500 hover:text-white transition-colors text-sm"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
