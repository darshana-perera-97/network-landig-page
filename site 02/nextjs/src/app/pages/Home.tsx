import { ArrowRight, Network, Shield, Cable } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";

export function Home() {
  const services = [
    {
      title: "Managed Network Services",
      description: "Enterprise-grade LAN, WAN, and WiFi infrastructure with 24/7 monitoring and intelligent automation.",
      icon: Network,
    },
    {
      title: "Next-Gen Cyber Security",
      description: "Advanced IDPS, firewalls, and NDR solutions with zero-trust architecture and continuous threat assessment.",
      icon: Shield,
    },
    {
      title: "Structural Cabling",
      description: "Expert planning, installation, and auditing of structured cabling systems for mission-critical operations.",
      icon: Cable,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1599949104055-2d04026aee1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwbmV0d29yayUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc3MzY1NTg1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Cybersecurity Infrastructure"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/95 via-[#050505]/80 to-[#050505]" />
          <div className="absolute inset-0 bg-[#FF0000]/5" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-32 md:py-48">
          <div className="max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 text-5xl md:text-7xl font-black tracking-tight text-white leading-tight"
            >
              ELITE INFRASTRUCTURE.{" "}
              <span className="text-[#FF0000] drop-shadow-[0_0_20px_rgba(255,0,0,0.6)]">
                ZERO-TRUST SECURITY.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-12 text-xl md:text-2xl text-white/80 font-medium max-w-3xl leading-relaxed"
            >
              Transforming network, wireless, and security solutions for the modern enterprise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded px-8 py-4 bg-[#FF0000] font-bold tracking-wide text-white text-lg shadow-[0_0_30px_rgba(255,0,0,0.6)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(255,0,0,0.9)] hover:scale-105"
              >
                INITIALIZE THREAT ASSESSMENT
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#050505]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded border border-[#8B0000]/30 bg-[#121212] p-8 transition-all duration-300 hover:border-[#FF0000] hover:shadow-[0_0_30px_rgba(255,0,0,0.2)]"
              >
                {/* Glassmorphism overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.15] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative">
                  {/* Icon */}
                  <div className="mb-6 inline-flex items-center justify-center rounded bg-[#FF0000]/10 p-4 ring-1 ring-[#8B0000] group-hover:ring-[#FF0000] transition-all duration-300">
                    <service.icon className="h-8 w-8 text-[#FF0000] group-hover:drop-shadow-[0_0_8px_rgba(255,0,0,0.8)]" />
                  </div>

                  {/* Title */}
                  <h3 className="mb-4 text-xl font-bold text-white uppercase tracking-wider">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/60 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#8B0000] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#8B0000] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-[#050505] to-[#121212]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 text-4xl md:text-5xl font-black text-white uppercase tracking-tight"
          >
            Ready to Secure Your Infrastructure?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-12 text-xl text-white/70"
          >
            Let our team of experts design a comprehensive security strategy tailored to your enterprise.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border-2 border-[#FF0000] rounded px-8 py-3 font-bold tracking-wide text-[#FF0000] transition-all duration-300 hover:bg-[#FF0000] hover:text-white hover:shadow-[0_0_30px_rgba(255,0,0,0.5)]"
            >
              EXPLORE OUR SERVICES
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
