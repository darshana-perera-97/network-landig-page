import { useState } from "react";
import { motion } from "motion/react";
import Masonry from "react-responsive-masonry";
import { Building2, Hotel, HardHat, ShoppingBag, ArrowRight } from "lucide-react";

export function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filters = ["All", "Health", "Hospitality", "Construction", "Retail"];

  const caseStudies = [
    {
      id: 1,
      title: "Kumbura Healthcare Network",
      industry: "Health",
      tag: "Healthcare",
      icon: Building2,
      image: "https://images.unsplash.com/photo-1764885449345-d0d6629bf7bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGhlYWx0aGNhcmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzM2NzE3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Deployed secure, HIPAA-compliant network infrastructure across 5 facilities with zero-trust architecture.",
      challenge: "Patient data security",
      solution: "End-to-end encryption + NDR",
      height: "tall",
    },
    {
      id: 2,
      title: "Siridantha Construction Sites",
      industry: "Construction",
      tag: "Construction",
      icon: HardHat,
      image: "https://images.unsplash.com/photo-1723107638858-331404b1a09a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzczNTU5NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Temporary high-speed network setup for 12 active construction sites with mobile security operations.",
      challenge: "Rapid deployment",
      solution: "Modular infrastructure",
      height: "medium",
    },
    {
      id: 3,
      title: "Luxury Hotel Chain Network",
      industry: "Hospitality",
      tag: "Hospitality",
      icon: Hotel,
      image: "https://images.unsplash.com/photo-1762421028657-347de51e7707?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3MzY3MTc4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Guest WiFi and POS system security for premium hospitality experience with 99.99% uptime guarantee.",
      challenge: "Guest experience + security",
      solution: "Segmented networks + monitoring",
      height: "tall",
    },
    {
      id: 4,
      title: "Retail Chain Expansion",
      industry: "Retail",
      tag: "Retail",
      icon: ShoppingBag,
      image: "https://images.unsplash.com/photo-1764795850248-97a5e986b242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzdG9yZSUyMG1vZGVybnxlbnwxfHx8fDE3NzM2NTcyMjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Standardized network and security infrastructure across 50+ retail locations with centralized management.",
      challenge: "Multi-site consistency",
      solution: "Centralized MSOC + automation",
      height: "medium",
    },
    {
      id: 5,
      title: "Medical Imaging Network",
      industry: "Health",
      tag: "Healthcare",
      icon: Building2,
      image: "https://images.unsplash.com/photo-1764885449345-d0d6629bf7bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGhlYWx0aGNhcmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzM2NzE3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "High-bandwidth infrastructure for real-time medical imaging transmission and archiving.",
      challenge: "Large file transfers",
      solution: "10Gbps fiber + QoS",
      height: "short",
    },
    {
      id: 6,
      title: "Resort WiFi Infrastructure",
      industry: "Hospitality",
      tag: "Hospitality",
      icon: Hotel,
      image: "https://images.unsplash.com/photo-1762421028657-347de51e7707?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3MzY3MTc4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Outdoor wireless coverage across 20-acre resort property with seamless roaming.",
      challenge: "Outdoor coverage",
      solution: "Weather-resistant APs + mesh",
      height: "short",
    },
  ];

  const filteredStudies = activeFilter === "All" 
    ? caseStudies 
    : caseStudies.filter(study => study.industry === activeFilter);

  return (
    <div className="bg-[#050505] min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#8B0000]/30">
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212] to-[#050505]" />

        <div className="relative mx-auto max-w-7xl px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="mb-6 text-5xl md:text-6xl font-black tracking-tight text-white uppercase">
              Case <span className="text-[#FF0000]">Studies</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 leading-relaxed">
              Real-world implementations across diverse industries, delivering measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="sticky top-20 z-40 border-b border-[#8B0000]/30 bg-[#121212]/95 backdrop-blur-md py-6">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-4 overflow-x-auto">
            <span className="text-sm font-bold text-white/60 uppercase tracking-wider whitespace-nowrap">
              Filter:
            </span>
            <div className="flex gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded font-bold text-sm tracking-wider transition-all duration-300 whitespace-nowrap ${
                    activeFilter === filter
                      ? "bg-[#FF0000] text-white shadow-[0_0_20px_rgba(255,0,0,0.5)]"
                      : "bg-[#050505] text-white/60 border border-[#8B0000]/30 hover:border-[#FF0000] hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Masonry Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <Masonry columnsCount={3} gutter="2rem">
            {filteredStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded border border-[#8B0000]/30 bg-[#121212] transition-all duration-300 hover:border-[#FF0000] hover:shadow-[0_0_40px_rgba(255,0,0,0.3)]"
              >
                {/* Image */}
                <div className={`relative overflow-hidden ${
                  study.height === 'tall' ? 'h-96' : 
                  study.height === 'medium' ? 'h-72' : 'h-56'
                }`}>
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                  
                  {/* Industry Tag */}
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-2 rounded bg-[#FF0000]/90 px-3 py-1.5 backdrop-blur-sm">
                      <study.icon className="h-4 w-4 text-white" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">
                        {study.tag}
                      </span>
                    </div>
                  </div>

                  {/* Client Logo Placeholder */}
                  <div className="absolute top-4 right-4 h-12 w-12 rounded bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <study.icon className="h-6 w-6 text-white/60" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-bold text-white uppercase tracking-wider group-hover:text-[#FF0000] transition-colors">
                    {study.title}
                  </h3>
                  <p className="mb-4 text-sm text-white/60 leading-relaxed">
                    {study.description}
                  </p>
                  
                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2">
                      <span className="text-xs font-bold text-[#FF0000] uppercase tracking-wider whitespace-nowrap">
                        Challenge:
                      </span>
                      <span className="text-xs text-white/60">{study.challenge}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-xs font-bold text-[#FF0000] uppercase tracking-wider whitespace-nowrap">
                        Solution:
                      </span>
                      <span className="text-xs text-white/60">{study.solution}</span>
                    </div>
                  </div>

                  {/* Read More */}
                  <button className="flex items-center gap-2 text-sm font-bold text-[#FF0000] uppercase tracking-wider group-hover:gap-3 transition-all duration-300">
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Glassmorphism overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.15] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </Masonry>
        </div>
      </section>
    </div>
  );
}
