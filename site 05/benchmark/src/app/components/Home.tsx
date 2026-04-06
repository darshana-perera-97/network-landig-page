import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight, Network, Shield, Cloud, Zap, Users, TrendingUp } from "lucide-react";

export function Home() {
  const features = [
    {
      icon: Network,
      title: "Network Infrastructure",
      description: "Build robust and scalable network solutions that grow with your business needs.",
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Protect your digital assets with enterprise-grade security measures and monitoring.",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Seamlessly migrate to the cloud with our expert guidance and support.",
    },
    {
      icon: Zap,
      title: "High Performance",
      description: "Experience lightning-fast connectivity and minimal downtime for your operations.",
    },
  ];

  const stats = [
    { number: "500+", label: "Projects Completed" },
    { number: "200+", label: "Happy Clients" },
    { number: "50+", label: "Team Members" },
    { number: "99.9%", label: "Uptime Guarantee" },
  ];

  return (
    <div className="bg-black">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwdGVjaG5vbG9neSUyMHNlcnZlcnN8ZW58MXx8fHwxNzc0MzMwMzA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Network technology"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-[#d5d5d5]">Powering Your</span>
              <br />
              <span className="text-[#c0ff6b]">Digital Future</span>
            </h1>
            <p className="text-xl text-[#d5d5d5] mb-8 max-w-2xl">
              Transform your business with cutting-edge network solutions and IT infrastructure. 
              We deliver reliability, security, and performance at scale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#c0ff6b] text-black px-8 py-4 rounded-lg hover:bg-[#a8e055] transition-colors"
              >
                Get Started
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#c0ff6b] text-[#c0ff6b] px-8 py-4 rounded-lg hover:bg-[#c0ff6b] hover:text-black transition-colors"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#656565]/10 border-y border-[#656565]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#c0ff6b] mb-2">
                  {stat.number}
                </div>
                <div className="text-[#d5d5d5]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-4">
              Why Choose <span className="text-[#c0ff6b]">Element Network</span>
            </h2>
            <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
              We provide comprehensive network solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#656565]/10 border border-[#656565] rounded-lg p-6 hover:border-[#c0ff6b] transition-colors group"
              >
                <div className="w-12 h-12 bg-[#c0ff6b] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon size={24} className="text-black" />
                </div>
                <h3 className="text-xl font-bold text-[#d5d5d5] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#d5d5d5]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-[#656565]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-6">
                Building the <span className="text-[#c0ff6b]">Infrastructure</span> of Tomorrow
              </h2>
              <p className="text-lg text-[#d5d5d5] mb-6">
                With over a decade of experience, Element Network has become a trusted partner 
                for businesses seeking reliable and innovative network solutions.
              </p>
              <p className="text-lg text-[#d5d5d5] mb-8">
                Our team of certified experts works tirelessly to ensure your digital 
                infrastructure is secure, scalable, and future-proof.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#c0ff6b] hover:gap-3 transition-all"
              >
                Learn More About Us
                <ArrowRight size={20} />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-[#c0ff6b]/20 rounded-lg blur-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NzQyMDg5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team collaboration"
                className="relative rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-4">
              Our <span className="text-[#c0ff6b]">Services</span>
            </h2>
            <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
              Comprehensive solutions for all your network and IT needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "IT Consulting",
                description: "Strategic guidance to optimize your technology investments",
              },
              {
                icon: Shield,
                title: "Security Solutions",
                description: "Comprehensive protection against evolving cyber threats",
              },
              {
                icon: TrendingUp,
                title: "Managed Services",
                description: "24/7 monitoring and support for your IT infrastructure",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-[#656565]/10 border border-[#656565] rounded-lg p-8 hover:border-[#c0ff6b] transition-colors"
              >
                <service.icon size={48} className="text-[#c0ff6b] mb-4" />
                <h3 className="text-2xl font-bold text-[#d5d5d5] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#d5d5d5] mb-6">{service.description}</p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-[#c0ff6b] hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#c0ff6b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Ready to Transform Your Network?
          </h2>
          <p className="text-xl text-black mb-8 max-w-3xl mx-auto">
            Get in touch with our experts today and discover how we can help your business thrive
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-black text-[#c0ff6b] px-8 py-4 rounded-lg hover:bg-[#656565] transition-colors"
          >
            Contact Us Today
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
