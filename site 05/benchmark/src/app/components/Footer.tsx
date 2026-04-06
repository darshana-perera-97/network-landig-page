import { Link } from "react-router";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-[#656565] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-[#c0ff6b]">Element</span>
              <span className="text-2xl font-bold text-[#d5d5d5] ml-1">Network</span>
            </div>
            <p className="text-[#d5d5d5] text-sm">
              Innovative network solutions for modern businesses. We deliver excellence in connectivity and digital infrastructure.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#c0ff6b] mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors text-sm">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#c0ff6b] mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-[#d5d5d5] text-sm">Network Infrastructure</li>
              <li className="text-[#d5d5d5] text-sm">Cloud Solutions</li>
              <li className="text-[#d5d5d5] text-sm">Cybersecurity</li>
              <li className="text-[#d5d5d5] text-sm">IT Consulting</li>
              <li className="text-[#d5d5d5] text-sm">Managed Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#c0ff6b] mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-[#d5d5d5] text-sm">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-[#c0ff6b]" />
                <span>123 Network St, Tech City, TC 12345</span>
              </li>
              <li className="flex items-center gap-2 text-[#d5d5d5] text-sm">
                <Phone size={16} className="flex-shrink-0 text-[#c0ff6b]" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-[#d5d5d5] text-sm">
                <Mail size={16} className="flex-shrink-0 text-[#c0ff6b]" />
                <span>info@elementnetwork.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#656565] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#d5d5d5] text-sm">
            © 2026 Element Network. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#d5d5d5] hover:text-[#c0ff6b] text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#d5d5d5] hover:text-[#c0ff6b] text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
