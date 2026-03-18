import { Link } from 'react-router';
import { Shield, Network, PenTool, ArrowRight } from 'lucide-react';

export function Home() {
  const highlights = [
    {
      icon: <Network className="w-8 h-8 text-slate-700" />,
      title: 'Managed Services',
      description:
        'Comprehensive network assessment, design, and implementation services supported by our dedicated operations center.',
    },
    {
      icon: <Shield className="w-8 h-8 text-slate-700" />,
      title: 'Cyber Security',
      description:
        'Advanced security solutions with proactive threat detection, intrusion prevention, and compliance management.',
    },
    {
      icon: <PenTool className="w-8 h-8 text-slate-700" />,
      title: 'Infrastructure Design',
      description:
        'Customized network architectures tailored to your unique requirements, from LAN to WAN and wireless solutions.',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl text-slate-900 mb-6 tracking-tight">
                Transforming Network Infrastructure
              </h1>
              <p className="text-lg text-slate-500 mb-8 leading-relaxed">
                Delivering comprehensive network, wireless, and security solutions
                to public and private sector organizations island-wide.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3.5 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors shadow-md hover:shadow-lg"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1762279389045-110301edeecc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG5ldHdvcmslMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MzYxODgwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Network Infrastructure"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-slate-100 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl text-slate-900 mb-3">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl text-slate-900 mb-4 tracking-tight">
            Ready to Transform Your Network?
          </h2>
          <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto">
            Partner with Element Networks for cutting-edge infrastructure solutions
            tailored to your business needs.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center px-8 py-3.5 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors shadow-md hover:shadow-lg"
          >
            Explore Our Services
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
