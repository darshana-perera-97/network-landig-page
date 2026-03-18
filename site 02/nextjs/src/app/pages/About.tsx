import { Activity, Shield, Zap, Eye } from "lucide-react";
import { motion } from "motion/react";

export function About() {
  const stats = [
    { label: "Network Uptime", value: "99.99%" },
    { label: "Threats Blocked Daily", value: "10M+" },
    { label: "Enterprise Clients", value: "500+" },
    { label: "24/7 Monitoring", value: "Active" },
  ];

  const capabilities = [
    {
      icon: Activity,
      title: "Real-Time Monitoring",
      description: "Continuous surveillance of network traffic, system performance, and security events.",
    },
    {
      icon: Shield,
      title: "Threat Intelligence",
      description: "AI-powered detection and response to emerging cyber threats before they impact operations.",
    },
    {
      icon: Zap,
      title: "Intelligent Automation",
      description: "Automated remediation and orchestration to minimize response times and human error.",
    },
    {
      icon: Eye,
      title: "Visibility & Analytics",
      description: "Comprehensive dashboards providing deep insights into infrastructure health and security posture.",
    },
  ];

  return (
    <div className="bg-[#050505]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#8B0000]/30">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1675627453084-505806a00406?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwbW9uaXRvcmluZyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzM2NzE3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Monitoring Dashboard"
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
              About <span className="text-[#FF0000]">Element Networks</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 leading-relaxed">
              A team of brilliant minds, bringing together highly secure infrastructure and intelligent automation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#121212] border-b border-[#8B0000]/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-black text-[#FF0000] mb-2 drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-white/60 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MSOC Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Managed Services <span className="text-[#FF0000]">Operations Centre</span>
            </h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              Our state-of-the-art MSOC provides 24/7/365 monitoring, detection, and response capabilities.
            </p>
          </motion.div>

          {/* Dashboard Wireframe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 rounded border-2 border-[#8B0000] bg-[#121212] p-8 shadow-[0_0_40px_rgba(255,0,0,0.15)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Panel - Alerts */}
              <div className="rounded border border-[#8B0000]/40 bg-[#050505] p-6">
                <h3 className="mb-4 text-sm font-bold text-[#FF0000] uppercase tracking-wider flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  Active Alerts
                </h3>
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded bg-[#121212] border border-[#8B0000]/20">
                      <div className="h-2 w-2 rounded-full bg-[#FF0000] shadow-[0_0_6px_rgba(255,0,0,0.8)] animate-pulse" />
                      <div className="flex-1">
                        <div className="h-2 bg-white/10 rounded w-full mb-1" />
                        <div className="h-2 bg-white/5 rounded w-2/3" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Center Panel - Network Map */}
              <div className="rounded border border-[#8B0000]/40 bg-[#050505] p-6">
                <h3 className="mb-4 text-sm font-bold text-[#FF0000] uppercase tracking-wider flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Network Status
                </h3>
                <div className="flex items-center justify-center h-48">
                  <div className="relative">
                    {/* Center node */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-16 w-16 rounded-full border-2 border-[#FF0000] bg-[#FF0000]/20 shadow-[0_0_20px_rgba(255,0,0,0.5)]" />
                    {/* Surrounding nodes */}
                    {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                      const radius = 60;
                      const x = Math.cos((angle * Math.PI) / 180) * radius;
                      const y = Math.sin((angle * Math.PI) / 180) * radius;
                      return (
                        <div
                          key={i}
                          className="absolute h-8 w-8 rounded-full border border-[#8B0000] bg-[#121212]"
                          style={{
                            left: `calc(50% + ${x}px)`,
                            top: `calc(50% + ${y}px)`,
                            transform: 'translate(-50%, -50%)',
                          }}
                        >
                          <div className="absolute inset-0 rounded-full border border-[#FF0000]/30 animate-pulse" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Panel - Metrics */}
              <div className="rounded border border-[#8B0000]/40 bg-[#050505] p-6">
                <h3 className="mb-4 text-sm font-bold text-[#FF0000] uppercase tracking-wider flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Performance
                </h3>
                <div className="space-y-4">
                  {['CPU Usage', 'Network Traffic', 'Memory', 'Latency'].map((metric) => (
                    <div key={metric}>
                      <div className="mb-2 flex justify-between text-xs text-white/60">
                        <span>{metric}</span>
                        <span>{Math.floor(Math.random() * 40 + 50)}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#121212] overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#8B0000] to-[#FF0000] rounded-full shadow-[0_0_8px_rgba(255,0,0,0.5)]"
                          style={{ width: `${Math.floor(Math.random() * 40 + 50)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Capabilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded border border-[#8B0000]/30 bg-[#121212] p-8 transition-all duration-300 hover:border-[#FF0000] hover:shadow-[0_0_30px_rgba(255,0,0,0.2)]"
              >
                <div className="mb-4 inline-flex items-center justify-center rounded bg-[#FF0000]/10 p-3 ring-1 ring-[#8B0000] group-hover:ring-[#FF0000] transition-all duration-300">
                  <capability.icon className="h-6 w-6 text-[#FF0000]" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white uppercase tracking-wider">
                  {capability.title}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {capability.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
