import { Heart, Hotel, Building2, ShoppingBag, ExternalLink } from 'lucide-react';

export function CaseStudies() {
  const industries = [
    {
      icon: <Heart className="w-10 h-10 text-slate-700" />,
      name: 'Health',
      description:
        'Delivering secure, high-performance network infrastructure for healthcare facilities, ensuring reliable connectivity for critical patient care systems and electronic health records.',
      projects: 'Multiple healthcare facilities',
      impact: 'Enhanced patient data security and system uptime',
      client: 'Logo available upon request',
    },
    {
      icon: <Hotel className="w-10 h-10 text-slate-700" />,
      name: 'Hospitality',
      description:
        'Implemented seamless WiFi coverage and guest management systems for luxury hotels and resorts, providing exceptional connectivity experiences for guests and staff.',
      projects: 'Premium hotel chains',
      impact: 'Improved guest satisfaction and operational efficiency',
      client: 'Kumbura',
    },
    {
      icon: <Building2 className="w-10 h-10 text-slate-700" />,
      name: 'Construction',
      description:
        'Deployed robust network solutions for construction firms, supporting project management systems, site connectivity, and secure data sharing across multiple locations.',
      projects: 'Large-scale construction operations',
      impact: 'Streamlined project coordination and communication',
      client: 'Siridantha Constructions',
    },
    {
      icon: <ShoppingBag className="w-10 h-10 text-slate-700" />,
      name: 'Retail',
      description:
        'Designed and implemented comprehensive network and security infrastructure for retail communications centers, supporting POS systems, inventory management, and customer connectivity.',
      projects: 'Multi-location retail operations',
      impact: 'Increased transaction reliability and network security',
      client: 'Income Communications Centre',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h1 className="text-5xl lg:text-6xl text-slate-900 mb-6 tracking-tight">
            Our Work & Partnerships
          </h1>
          <p className="text-lg text-slate-500 max-w-3xl leading-relaxed">
            Partnering for success across diverse industries. Explore how we've
            helped organizations transform their network infrastructure.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-6">{industry.icon}</div>
                <h2 className="text-2xl text-slate-900 mb-4">{industry.name}</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {industry.description}
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-slate-700 rounded-full mt-2 mr-3" />
                    <div>
                      <p className="text-sm text-slate-500">Projects</p>
                      <p className="text-sm text-slate-700">{industry.projects}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-slate-700 rounded-full mt-2 mr-3" />
                    <div>
                      <p className="text-sm text-slate-500">Impact</p>
                      <p className="text-sm text-slate-700">{industry.impact}</p>
                    </div>
                  </div>
                </div>
                <div className="pt-6 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Featured Client</p>
                      <p className="text-sm text-slate-700">{industry.client}</p>
                    </div>
                    <div className="w-16 h-16 bg-slate-50 rounded-lg flex items-center justify-center">
                      <ExternalLink className="w-6 h-6 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-2xl text-slate-900 mb-4">Trusted by Leading Organizations</h2>
          <p className="text-slate-500 mb-12 max-w-2xl mx-auto">
            We're proud to partner with forward-thinking organizations across multiple
            industries, delivering network solutions that drive business success.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['Kumbura', 'Siridantha', 'Income Communications', 'Health Partners'].map(
              (client, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center"
                >
                  <p className="text-slate-400 text-sm">{client}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl text-slate-900 mb-2">50+</div>
              <p className="text-sm text-slate-500">Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-slate-900 mb-2">100%</div>
              <p className="text-sm text-slate-500">Client Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-slate-900 mb-2">24/7</div>
              <p className="text-sm text-slate-500">Support Coverage</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-slate-900 mb-2">99.9%</div>
              <p className="text-sm text-slate-500">Network Uptime</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
