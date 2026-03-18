import { Link } from 'react-router';
import {
  Network,
  Wifi,
  Globe,
  Search,
  CheckCircle2,
  Shield,
  Cable,
  PenTool,
  Radio,
  Lock,
  ArrowRight,
} from 'lucide-react';

export function Services() {
  const networkServices = [
    {
      icon: <Network className="w-8 h-8 text-slate-700" />,
      title: 'Local Area Networks (LAN)',
      description:
        'Small networks to very large enterprise/campus networks supporting high performance, high capacity, resilient connectivity for all applications ensuring the integrity and security of the data carried.',
    },
    {
      icon: <Wifi className="w-8 h-8 text-slate-700" />,
      title: 'WiFi Networks (WLAN)',
      description:
        'Small to very large wireless networks, supporting few remote users, to thousands of users within a busy campus environment.',
    },
    {
      icon: <Globe className="w-8 h-8 text-slate-700" />,
      title: 'Wide Area Networks (WAN)',
      description:
        'Cost effective, secure solutions to maximize your connectivity, reducing costs, increasing performance and security whether you wish to interconnect a couple of sites to a world-wide network.',
    },
  ];

  const professionalServices = [
    'Project planning and best-practice deployment strategies',
    'Design, implementation and commissioning',
    'WiFi and LAN surveys',
    'Network installation and configuration',
    'Network and security audits',
    'Project Management',
    'Cyber Security Vulnerability Risk Assessments',
  ];

  const specializedServices = [
    {
      icon: <Search className="w-8 h-8 text-slate-700" />,
      title: 'Network Detection & Response (NDR)',
      description:
        'Detect, investigate, and neutralize threats across your network before they cause damage. Element Networks delivers next-generation visibility and response capabilities through partnerships with leading NDR vendors to strengthen threat detection, containment, and remediation.',
    },
    {
      icon: <Cable className="w-8 h-8 text-slate-700" />,
      title: 'Expert Cabling Infrastructure',
      description:
        'A reliable and high-performance network starts with the right infrastructure. We cover all aspects of designing, implementing and supporting network infrastructure, from comprehensive site surveys/audits and recommendation plans, to cabinet and access point installations, including comprehensive testing.',
    },
    {
      icon: <PenTool className="w-8 h-8 text-slate-700" />,
      title: 'Customized Design',
      description:
        "At Element Networks, we understand that one size doesn't fit all when it comes to network and security solutions. Our expert team collaborates closely with clients to capture their requirements and translate them into high functioning 'Next Gen' secure networks.",
    },
    {
      icon: <Radio className="w-8 h-8 text-slate-700" />,
      title: 'Wireless Networking',
      description:
        "We're at the forefront of wireless networking solutions, revolutionizing connectivity for businesses of all sizes. Whether you require seamless indoor coverage or expansive outdoor connectivity, our team delivers tailored solutions that prioritize reliability, security, and performance.",
    },
    {
      icon: <Lock className="w-8 h-8 text-slate-700" />,
      title: 'Network Security',
      description:
        'Robust network security solutions that safeguard the integrity and confidentiality of data across enterprise networks. We offer advanced technologies including firewalls, intrusion detection and prevention systems (IDPS), and secure access controls, tailored to meet unique organizational needs.',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl text-slate-900 mb-6 tracking-tight">
            Our Services
          </h1>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed">
            Comprehensive network solutions tailored to your business needs. From
            infrastructure design to managed security, we've got you covered.
          </p>
        </div>
      </section>

      {/* Network Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl lg:text-4xl text-slate-900 mb-4 tracking-tight">
              Network Services
            </h2>
            <p className="text-slate-600 leading-relaxed max-w-3xl">
              Element Networks has been designing, deploying, maintaining and
              supporting network infrastructure for a number of private and public
              sector industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {networkServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl text-slate-900 mb-3">{service.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <button className="text-sm text-slate-700 hover:text-slate-900 flex items-center group">
                  Read More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment & Planning */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl lg:text-4xl text-slate-900 mb-6 tracking-tight">
                Assessment & Planning
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Element Networks specializes in comprehensive network assessment,
                design, and network implementation. We design, install, commission
                and support networks with our experienced and accredited
                professional services teams.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our ethos is to provide dedicated technical and after sales support
                to our customers, during and after a project implementation.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl text-slate-900 mb-6">
                Professional Services
              </h3>
              <div className="space-y-3">
                {professionalServices.map((service, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-slate-700 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-600">{service}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specializedServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl text-slate-900 mb-3">{service.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <button className="text-sm text-slate-700 hover:text-slate-900 flex items-center group">
                  Read More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl text-slate-900 mb-4 tracking-tight">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto">
            Let's discuss how our services can transform your network
            infrastructure and security posture.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-3.5 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors shadow-md hover:shadow-lg"
          >
            Contact Us Today
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
