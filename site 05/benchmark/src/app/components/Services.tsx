import { Network, Shield, Cloud, Server, Wifi, Database, Lock, Activity } from "lucide-react";
import { Link } from "react-router";

export function Services() {
  const services = [
    {
      icon: Network,
      title: "Network Infrastructure",
      description: "Design and implement robust network architectures that support your business growth.",
      features: [
        "Network Design & Planning",
        "LAN/WAN Implementation",
        "Network Optimization",
        "Performance Monitoring",
      ],
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Seamlessly migrate to the cloud with our expert consultation and implementation.",
      features: [
        "Cloud Migration",
        "Hybrid Cloud Solutions",
        "Cloud Security",
        "Cost Optimization",
      ],
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Protect your business with comprehensive security solutions and threat monitoring.",
      features: [
        "Security Audits",
        "Threat Detection",
        "Firewall Management",
        "Security Training",
      ],
    },
    {
      icon: Server,
      title: "Data Center Services",
      description: "Build and manage efficient data centers with high availability and reliability.",
      features: [
        "Data Center Design",
        "Infrastructure Management",
        "Disaster Recovery",
        "Colocation Services",
      ],
    },
    {
      icon: Wifi,
      title: "Wireless Solutions",
      description: "Deploy secure and high-performance wireless networks for your organization.",
      features: [
        "WiFi Design & Deployment",
        "Wireless Security",
        "Coverage Optimization",
        "Guest Network Setup",
      ],
    },
    {
      icon: Database,
      title: "Data Management",
      description: "Optimize data storage, backup, and recovery systems for business continuity.",
      features: [
        "Data Backup Solutions",
        "Storage Optimization",
        "Data Recovery",
        "Database Management",
      ],
    },
    {
      icon: Lock,
      title: "Access Control",
      description: "Implement secure access management systems to protect your resources.",
      features: [
        "Identity Management",
        "Multi-Factor Authentication",
        "Access Policies",
        "Compliance Management",
      ],
    },
    {
      icon: Activity,
      title: "Managed Services",
      description: "24/7 monitoring and support to keep your IT infrastructure running smoothly.",
      features: [
        "24/7 Monitoring",
        "Help Desk Support",
        "Patch Management",
        "Performance Reporting",
      ],
    },
  ];

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#656565]/20 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#d5d5d5] mb-6">
            Our <span className="text-[#c0ff6b]">Services</span>
          </h1>
          <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
            Comprehensive IT and network solutions designed to drive your business forward. 
            From infrastructure to security, we've got you covered.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#656565]/10 border border-[#656565] rounded-lg p-8 hover:border-[#c0ff6b] transition-all hover:transform hover:scale-105"
              >
                <div className="w-16 h-16 bg-[#c0ff6b] rounded-lg flex items-center justify-center mb-6">
                  <service.icon size={32} className="text-black" />
                </div>
                <h3 className="text-2xl font-bold text-[#d5d5d5] mb-4">
                  {service.title}
                </h3>
                <p className="text-[#d5d5d5] mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[#d5d5d5]">
                      <span className="text-[#c0ff6b] mt-1">→</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-[#656565]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-4">
              Our <span className="text-[#c0ff6b]">Process</span>
            </h2>
            <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
              A proven methodology to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "We analyze your needs and challenges" },
              { step: "02", title: "Planning", description: "Design a customized solution for your business" },
              { step: "03", title: "Implementation", description: "Deploy with minimal disruption" },
              { step: "04", title: "Support", description: "Ongoing maintenance and optimization" },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl font-bold text-[#c0ff6b] mb-4">{process.step}</div>
                <h3 className="text-xl font-bold text-[#d5d5d5] mb-2">{process.title}</h3>
                <p className="text-[#d5d5d5]">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-6">
            Let's Discuss Your <span className="text-[#c0ff6b]">Project</span>
          </h2>
          <p className="text-xl text-[#d5d5d5] mb-8">
            Ready to get started? Contact us today for a free consultation.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-[#c0ff6b] text-black px-8 py-4 rounded-lg hover:bg-[#a8e055] transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
