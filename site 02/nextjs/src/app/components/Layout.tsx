import { Link, Outlet, useLocation } from "react-router";
import { Shield } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-[#8B0000]/30 bg-[#050505]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <Shield className="h-8 w-8 text-[#FF0000] group-hover:drop-shadow-[0_0_8px_rgba(255,0,0,0.8)] transition-all duration-300" />
                <div className="absolute inset-0 bg-[#FF0000] blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
              </div>
              <span className="text-xl font-black tracking-wider text-white uppercase">
                Element Networks
              </span>
            </Link>

            {/* Navigation */}
            <nav className="flex items-center gap-8">
              {[
                { name: "HOME", path: "/" },
                { name: "ABOUT", path: "/about" },
                { name: "SERVICES", path: "/services" },
                { name: "CASE STUDIES", path: "/case-studies" },
                { name: "CONTACT", path: "/contact" },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative text-sm font-bold tracking-wider transition-all duration-300 ${
                    isActive(item.path)
                      ? "text-[#FF0000]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.name}
                  {isActive(item.path) && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#FF0000] shadow-[0_0_8px_rgba(255,0,0,0.8)]" />
                  )}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <button className="group relative overflow-hidden rounded px-6 py-2.5 bg-[#FF0000] font-bold tracking-wide text-white shadow-[0_0_20px_rgba(255,0,0,0.5)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,0,0,0.8)] hover:scale-105">
              <span className="relative z-10">GET A QUOTE</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#8B0000]/30 bg-[#121212] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-6 w-6 text-[#FF0000]" />
                <span className="font-black tracking-wider text-white uppercase">
                  Element Networks
                </span>
              </div>
              <p className="text-sm text-white/60">
                Elite infrastructure. Zero-trust security.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4 uppercase tracking-wider">Company</h4>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-sm text-white/60 hover:text-[#FF0000] transition-colors">About Us</Link></li>
                <li><Link to="/services" className="text-sm text-white/60 hover:text-[#FF0000] transition-colors">Services</Link></li>
                <li><Link to="/case-studies" className="text-sm text-white/60 hover:text-[#FF0000] transition-colors">Case Studies</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 uppercase tracking-wider">Services</h4>
              <ul className="space-y-2">
                <li><span className="text-sm text-white/60">Network Services</span></li>
                <li><span className="text-sm text-white/60">Cyber Security</span></li>
                <li><span className="text-sm text-white/60">Structured Cabling</span></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 uppercase tracking-wider">Contact</h4>
              <ul className="space-y-2">
                <li><a href="mailto:info@element-networks.com" className="text-sm text-white/60 hover:text-[#FF0000] transition-colors">info@element-networks.com</a></li>
                <li><span className="text-sm text-white/60">025 22</span></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-[#8B0000]/30 text-center">
            <p className="text-sm text-white/40">
              © 2026 Element Networks. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
