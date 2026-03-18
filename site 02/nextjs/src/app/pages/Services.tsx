import { Network, Briefcase, Eye, Cable, Shield, Wifi, Globe, FileCheck, Activity, Lock, Server, UserCheck } from "lucide-react";
import { motion } from "motion/react";

export function Services() {
  const serviceCategories = [
    {
      title: "Network Services",
      icon: Network,
      services: [
        { name: "LAN Design & Implementation", icon: Network },
        { name: "WAN Optimization", icon: Globe },
        { name: "WiFi Infrastructure", icon: Wifi },
        { name: "Network Monitoring", icon: Activity },
      ],
    },
    {
      title: "Professional Services",
      icon: Briefcase,
      services: [
        { name: "Infrastructure Planning", icon: FileCheck },
        { name: "Security Audit", icon: Eye },
        { name: "Project Management", icon: Briefcase },
        { name: "Compliance Consulting", icon: UserCheck },
      ],
    },
    {
      title: "NDR Solutions",
      icon: Eye,
      services: [
        { name: "Network Detection & Response", icon: Eye },
        { name: "Threat Hunting", icon: Activity },
        { name: "Incident Response", icon: Shield },
        { name: "Forensic Analysis", icon: FileCheck },
      ],
    },
    {
      title: "Expert Cabling",
      icon: Cable,
      services: [
        { name: "Structured Cabling", icon: Cable },
        { name: "Site Surveys", icon: FileCheck },
        { name: "Cable Management", icon: Network },
        { name: "Certification & Testing", icon: UserCheck },
      ],
    },
    {
      title: "Security Services",
      icon: Shield,
      services: [
        { name: "IDPS Implementation", icon: Shield },
        { name: "Next-Gen Firewalls", icon: Lock },
        { name: "Access Control", icon: UserCheck },
        { name: "Security Operations", icon: Server },
      ],
    },
  ];

  return (
    <div className="bg-[#050505] min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#8B0000]/30">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwc2VydmVyJTIwcm9vbXxlbnwxfHx8fDE3NzM1ODgyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Data Center"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/90 to-[#050505]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="mb-6 text-5xl md:text-6xl font-black tracking-tight text-white uppercase">
              Services <span className="text-[#FF0000]">Hub</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 leading-relaxed">
              Comprehensive solutions for enterprise network, security, and infrastructure needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="group relative overflow-hidden rounded border border-[#8B0000]/30 bg-[#121212] transition-all duration-300 hover:border-[#FF0000] hover:shadow-[0_0_30px_rgba(255,0,0,0.2)]"
              >
                {/* Glassmorphism overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.15] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Header */}
                <div className="relative border-b border-[#8B0000]/30 bg-[#050505] p-6">
                  <div className="mb-4 inline-flex items-center justify-center rounded bg-[#FF0000]/10 p-4 ring-1 ring-[#8B0000] group-hover:ring-[#FF0000] transition-all duration-300">
                    <category.icon className="h-8 w-8 text-[#FF0000] group-hover:drop-shadow-[0_0_8px_rgba(255,0,0,0.8)]" />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-wider">
                    {category.title}
                  </h3>
                </div>

                {/* Services List */}
                <div className="relative p-6 space-y-4">
                  {category.services.map((service, serviceIndex) => (
                    <div
                      key={service.name}
                      className="flex items-start gap-3 group/item"
                    >
                      <div className="mt-0.5 rounded bg-[#FF0000]/10 p-2 ring-1 ring-[#8B0000]/50 group-hover/item:ring-[#FF0000]/50 transition-all duration-300">
                        <service.icon className="h-4 w-4 text-[#FF0000]/70 group-hover/item:text-[#FF0000]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white/80 group-hover/item:text-white transition-colors">
                          {service.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#8B0000]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-[#8B0000]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}

            {/* Custom Solutions Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: serviceCategories.length * 0.1 }}
              className="group relative overflow-hidden rounded border-2 border-[#FF0000]/50 bg-gradient-to-br from-[#121212] to-[#050505] p-8 flex flex-col items-center justify-center text-center shadow-[0_0_30px_rgba(255,0,0,0.2)]"
            >
              <div className="absolute inset-0 bg-[#FF0000]/5" />
              <div className="relative">
                <div className="mb-6 inline-flex items-center justify-center rounded-full bg-[#FF0000]/20 p-6 ring-2 ring-[#FF0000]">
                  <Shield className="h-12 w-12 text-[#FF0000] drop-shadow-[0_0_12px_rgba(255,0,0,0.8)]" />
                </div>
                <h3 className="mb-4 text-2xl font-black text-white uppercase tracking-wider">
                  Custom Solutions
                </h3>
                <p className="text-white/70 mb-6 leading-relaxed">
                  Need something specific? We design tailored infrastructure and security solutions for unique enterprise requirements.
                </p>
                <button className="group/btn inline-flex items-center gap-2 border-2 border-[#FF0000] rounded px-6 py-3 font-bold tracking-wide text-[#FF0000] transition-all duration-300 hover:bg-[#FF0000] hover:text-white hover:shadow-[0_0_30px_rgba(255,0,0,0.5)]">
                  CONTACT US
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visual Diagrams Section */}
      <section className="py-24 bg-[#121212] border-t border-[#8B0000]/30">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Technical <span className="text-[#FF0000]">Advantages</span>
            </h2>
            <p className="text-xl text-white/60">
              Visualizing our approach to enterprise networking and security
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Wireless Coverage Optimization */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded border border-[#8B0000]/30 bg-[#050505] p-8"
            >
              <h3 className="mb-6 text-xl font-bold text-white uppercase tracking-wider flex items-center gap-3">
                <Wifi className="h-6 w-6 text-[#FF0000]" />
                Wireless Coverage Optimization
              </h3>
              <div className="relative h-64 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Coverage zones */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="absolute h-48 w-48 rounded-full border-2 border-[#FF0000]/20 bg-[#FF0000]/5" />
                    <div className="absolute h-32 w-32 rounded-full border-2 border-[#FF0000]/40 bg-[#FF0000]/10" />
                    <div className="absolute h-16 w-16 rounded-full border-2 border-[#FF0000] bg-[#FF0000]/20 shadow-[0_0_20px_rgba(255,0,0,0.5)]" />
                  </div>
                  {/* Access points */}
                  {[
                    { top: '10%', left: '20%' },
                    { top: '10%', right: '20%' },
                    { bottom: '10%', left: '30%' },
                    { bottom: '10%', right: '30%' },
                  ].map((pos, i) => (
                    <div
                      key={i}
                      className="absolute h-6 w-6 rounded bg-[#FF0000] shadow-[0_0_12px_rgba(255,0,0,0.6)]"
                      style={pos}
                    >
                      <div className="absolute inset-0 rounded animate-ping bg-[#FF0000] opacity-50" />
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-6 text-sm text-white/60 leading-relaxed">
                Strategic access point placement ensures complete coverage with minimal interference and optimal performance.
              </p>
            </motion.div>

            {/* Layered Security Defense */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded border border-[#8B0000]/30 bg-[#050505] p-8"
            >
              <h3 className="mb-6 text-xl font-bold text-white uppercase tracking-wider flex items-center gap-3">
                <Shield className="h-6 w-6 text-[#FF0000]" />
                Layered Defense Strategy
              </h3>
              <div className="space-y-4">
                {[
                  { layer: 'Perimeter Defense', width: '100%', opacity: '20' },
                  { layer: 'Firewall & IDPS', width: '85%', opacity: '30' },
                  { layer: 'Access Control', width: '70%', opacity: '40' },
                  { layer: 'Network Segmentation', width: '55%', opacity: '50' },
                  { layer: 'Core Assets', width: '40%', opacity: '60' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="mb-1 text-xs font-medium text-white/70">
                        {item.layer}
                      </div>
                      <div className="h-10 rounded border border-[#8B0000]/40 bg-[#121212] overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#8B0000] to-[#FF0000] flex items-center justify-center"
                          style={{ 
                            width: item.width,
                            opacity: parseInt(item.opacity) / 100,
                          }}
                        >
                          <Shield className="h-5 w-5 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-white/60 leading-relaxed">
                Multiple security layers provide defense-in-depth protection against sophisticated threats.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
