export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-[#d5d5d5] z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#c0ff6b] rounded-sm"></div>
            <span className="text-xl text-black">Element Networks</span>
          </div>
          <div className="hidden md:flex gap-8 text-[#656565]">
            <a href="#about" className="hover:text-black transition-colors">About</a>
            <a href="#services" className="hover:text-black transition-colors">Services</a>
            <a href="#contact" className="hover:text-black transition-colors">Contact</a>
          </div>
          <button className="bg-[#c0ff6b] text-black px-6 py-2 rounded-sm hover:bg-[#b0ef5b] transition-colors">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-6xl mb-6 text-black">
              Transformational Network & Security Solutions
            </h1>
            <p className="text-xl text-[#656565] mb-8 leading-relaxed">
              Element Networks delivers wide range of network, wireless and security solutions,
              technologies and services to public and private sector organisations across island wide.
            </p>
            <div className="flex gap-4">
              <button className="bg-[#c0ff6b] text-black px-8 py-3 rounded-sm hover:bg-[#b0ef5b] transition-colors">
                Explore Services
              </button>
              <button className="border border-[#656565] text-[#656565] px-8 py-3 rounded-sm hover:border-black hover:text-black transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-[#c0ff6b] text-black px-4 py-1 rounded-sm mb-4">
                About Us
              </div>
              <h2 className="text-4xl mb-6 text-black">
                Brilliant Minds, Secure Infrastructure
              </h2>
              <p className="text-[#656565] leading-relaxed mb-4">
                Element networks specialise in comprehensive network assessment, design, and
                implementation services to meet your business requirements and future growth.
              </p>
              <p className="text-[#656565] leading-relaxed">
                We are a team of brilliant minds, bringing together highly secure infrastructure,
                advanced cyber security, intelligent automation all supported by our Managed
                Services Operations Centre.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-sm border border-[#d5d5d5]">
                <div className="text-4xl mb-2 text-[#c0ff6b]">24/7</div>
                <p className="text-[#656565]">Support Available</p>
              </div>
              <div className="bg-white p-6 rounded-sm border border-[#d5d5d5]">
                <div className="text-4xl mb-2 text-[#c0ff6b]">100+</div>
                <p className="text-[#656565]">Projects Delivered</p>
              </div>
              <div className="bg-white p-6 rounded-sm border border-[#d5d5d5]">
                <div className="text-4xl mb-2 text-[#c0ff6b]">15+</div>
                <p className="text-[#656565]">Years Experience</p>
              </div>
              <div className="bg-white p-6 rounded-sm border border-[#d5d5d5]">
                <div className="text-4xl mb-2 text-[#c0ff6b]">50+</div>
                <p className="text-[#656565]">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#c0ff6b] text-black px-4 py-1 rounded-sm mb-4">
              Our Services
            </div>
            <h2 className="text-4xl text-black mb-4">
              Comprehensive Network Solutions
            </h2>
            <p className="text-[#656565] max-w-2xl mx-auto">
              From design to implementation, we provide end-to-end solutions for your network infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-8 border border-[#d5d5d5] rounded-sm hover:border-[#c0ff6b] transition-colors group">
              <div className="w-12 h-12 bg-[#c0ff6b]/10 rounded-sm mb-6 flex items-center justify-center group-hover:bg-[#c0ff6b] transition-colors">
                <div className="w-6 h-6 bg-[#c0ff6b] rounded-sm group-hover:bg-black"></div>
              </div>
              <h3 className="text-xl mb-4 text-black">Network Services</h3>
              <p className="text-[#656565] mb-6">
                Designing, deploying, maintaining and supporting network infrastructure for private and public sector industries.
              </p>
              <ul className="space-y-2 text-[#656565]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#c0ff6b] rounded-full"></span>
                  Local Area Networks (LAN)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#c0ff6b] rounded-full"></span>
                  WiFi Networks (WLAN)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#c0ff6b] rounded-full"></span>
                  Wide Area Networks (WAN)
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 border border-[#d5d5d5] rounded-sm hover:border-[#c0ff6b] transition-colors group">
              <div className="w-12 h-12 bg-[#c0ff6b]/10 rounded-sm mb-6 flex items-center justify-center group-hover:bg-[#c0ff6b] transition-colors">
                <div className="w-6 h-6 bg-[#c0ff6b] rounded-sm group-hover:bg-black"></div>
              </div>
              <h3 className="text-xl mb-4 text-black">Wireless Networking</h3>
              <p className="text-[#656565] mb-6">
                Revolutionizing connectivity with cutting-edge wireless technologies for businesses of all sizes.
              </p>
              <ul className="space-y-2 text-[#656565]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#c0ff6b] rounded-full"></span>
                  Seamless indoor coverage
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#c0ff6b] rounded-full"></span>
                  Expansive outdoor connectivity
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#c0ff6b] rounded-full"></span>
                  Optimized architecture
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 border border-[#d5d5d5] rounded-sm hover:border-[#c0ff6b] transition-colors group">
              <div className="w-12 h-12 bg-[#c0ff6b]/10 rounded-sm mb-6 flex items-center justify-center group-hover:bg-[#c0ff6b] transition-colors">
                <div className="w-6 h-6 bg-[#c0ff6b] rounded-sm group-hover:bg-black"></div>
              </div>
              <h3 className="text-xl mb-4 text-black">Network Security</h3>
              <p className="text-[#656565] mb-6">
                Robust security solutions that safeguard the integrity and confidentiality of data across enterprise networks.
              </p>
              <ul className="space-y-2 text-[#656565]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#c0ff6b] rounded-full"></span>
                  Advanced firewalls
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#c0ff6b] rounded-full"></span>
                  Intrusion detection
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#c0ff6b] rounded-full"></span>
                  Secure access controls
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Services */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-[#c0ff6b] text-black px-4 py-1 rounded-sm mb-4">
                Professional Services
              </div>
              <h2 className="text-4xl mb-6 text-white">
                Expert Solutions, Tailored to Your Needs
              </h2>
              <p className="text-[#d5d5d5] leading-relaxed mb-8">
                At Element Networks we design, install, commission and support networks with our
                experienced and accredited professional services teams.
              </p>
              <button className="bg-[#c0ff6b] text-black px-8 py-3 rounded-sm hover:bg-[#b0ef5b] transition-colors">
                Learn More
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-[#656565]/10 p-4 rounded-sm border border-[#656565]/20">
                <span className="text-[#c0ff6b] mt-1">✓</span>
                <span className="text-white">Project planning and best-practice deployment strategies</span>
              </div>
              <div className="flex items-start gap-4 bg-[#656565]/10 p-4 rounded-sm border border-[#656565]/20">
                <span className="text-[#c0ff6b] mt-1">✓</span>
                <span className="text-white">Design, implementation and commissioning</span>
              </div>
              <div className="flex items-start gap-4 bg-[#656565]/10 p-4 rounded-sm border border-[#656565]/20">
                <span className="text-[#c0ff6b] mt-1">✓</span>
                <span className="text-white">WiFi and LAN surveys</span>
              </div>
              <div className="flex items-start gap-4 bg-[#656565]/10 p-4 rounded-sm border border-[#656565]/20">
                <span className="text-[#c0ff6b] mt-1">✓</span>
                <span className="text-white">Network and security audits</span>
              </div>
              <div className="flex items-start gap-4 bg-[#656565]/10 p-4 rounded-sm border border-[#656565]/20">
                <span className="text-[#c0ff6b] mt-1">✓</span>
                <span className="text-white">Cyber Security Vulnerability Risk Assessments</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#f8f8f8] to-white p-12 rounded-sm border border-[#d5d5d5]">
              <h3 className="text-2xl mb-4 text-black">Network Detection & Response</h3>
              <p className="text-[#656565] mb-6 leading-relaxed">
                Detect, investigate, and neutralize threats across your network before they cause damage.
                Next-generation visibility and response capabilities through partnerships with leading NDR vendors.
              </p>
              <button className="text-black flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <span className="text-[#c0ff6b]">→</span>
              </button>
            </div>

            <div className="bg-gradient-to-br from-[#f8f8f8] to-white p-12 rounded-sm border border-[#d5d5d5]">
              <h3 className="text-2xl mb-4 text-black">Expert Cabling Infrastructure</h3>
              <p className="text-[#656565] mb-6 leading-relaxed">
                A reliable and high-performance network starts with the right infrastructure.
                Comprehensive site surveys, cabinet installations, and testing services.
              </p>
              <button className="text-black flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <span className="text-[#c0ff6b]">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-[#c0ff6b]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6 text-black">
            Ready to Transform Your Network Infrastructure?
          </h2>
          <p className="text-xl text-black/80 mb-8">
            Let's discuss how we can help secure and optimize your business connectivity
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-black text-white px-8 py-3 rounded-sm hover:bg-[#656565] transition-colors">
              Contact Us Today
            </button>
            <button className="border-2 border-black text-black px-8 py-3 rounded-sm hover:bg-black hover:text-white transition-colors">
              View Case Studies
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#c0ff6b] rounded-sm"></div>
                <span className="text-xl">Element Networks</span>
              </div>
              <p className="text-[#d5d5d5]">
                Transformational network and security solutions island wide.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Services</h4>
              <ul className="space-y-2 text-[#d5d5d5]">
                <li><a href="#" className="hover:text-[#c0ff6b] transition-colors">Network Services</a></li>
                <li><a href="#" className="hover:text-[#c0ff6b] transition-colors">Wireless Networking</a></li>
                <li><a href="#" className="hover:text-[#c0ff6b] transition-colors">Network Security</a></li>
                <li><a href="#" className="hover:text-[#c0ff6b] transition-colors">Cabling Infrastructure</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-[#d5d5d5]">
                <li><a href="#" className="hover:text-[#c0ff6b] transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-[#c0ff6b] transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-[#c0ff6b] transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-[#c0ff6b] transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Industries</h4>
              <ul className="space-y-2 text-[#d5d5d5]">
                <li>Healthcare</li>
                <li>Hospitality</li>
                <li>Education</li>
                <li>Enterprise</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#656565] pt-8 text-center text-[#d5d5d5]">
            <p>© 2026 Element Networks. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}