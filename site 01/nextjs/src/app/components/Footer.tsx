import { Link } from 'react-router';
import { Mail, Phone, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-white border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div>
            <div className="text-xl tracking-tight text-slate-800 mb-4">
              Element <span className="text-slate-400">Networks</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Delivering transformational network, wireless, and security solutions
              to organizations across the island.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm text-slate-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm text-slate-800 mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-slate-500">
                <Mail size={16} />
                <a
                  href="mailto:info@element-networks.com"
                  className="hover:text-slate-800 transition-colors"
                >
                  info@element-networks.com
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-500">
                <Phone size={16} />
                <a
                  href="tel:02522"
                  className="hover:text-slate-800 transition-colors"
                >
                  025 22
                </a>
              </div>
              <div className="flex space-x-3 mt-4">
                <a
                  href="#"
                  className="text-slate-400 hover:text-slate-800 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="#"
                  className="text-slate-400 hover:text-slate-800 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-100">
          <p className="text-sm text-slate-400 text-center">
            © 2026 Element Networks. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
