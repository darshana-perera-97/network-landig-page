import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Shield, Activity, Network, Clock } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
                TRANSFORMATIONAL NETWORKS.{" "}
                <span className="block mt-2">ISLAND-WIDE SECURITY.</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Delivering a comprehensive wide range of network, wireless, and
                security solutions for public and private sectors.
              </p>
              <div className="flex gap-4">
                <Button variant="primary" href="/contact" showArrow>
                  Get started
                </Button>
                <Button variant="secondary" href="/services">
                  Our Services
                </Button>
              </div>
            </motion.div>

            {/* Right Visual - Security Dashboard Mockup */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 shadow-lg">
                {/* Network Diagram Visualization */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <motion.div
                      key={i}
                      className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                    >
                      <Network className="w-8 h-8 text-[#A3D950]" />
                    </motion.div>
                  ))}
                </div>

                {/* Security Dashboard Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                >
                  <Card className="border-2 border-[#A3D950]/20">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">
                          Security Status
                        </p>
                        <h3 className="text-2xl font-bold text-gray-900">
                          Active Threats Blocked
                        </h3>
                      </div>
                      <Shield className="w-8 h-8 text-[#A3D950]" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">DDoS Attacks</span>
                        <span className="text-sm font-medium text-[#A3D950]">
                          247 Blocked
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Malware Attempts</span>
                        <span className="text-sm font-medium text-[#A3D950]">
                          1,523 Blocked
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Uptime</span>
                        <span className="text-sm font-medium text-[#A3D950]">
                          99.9%
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Logo Strip */}
          <motion.div
            className="mt-20 pt-12 border-t border-gray-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <p className="text-sm text-gray-500 text-center mb-8">
              Trusted by leading organizations
            </p>
            <div className="flex items-center justify-center gap-16 flex-wrap">
              <div className="text-gray-400 font-semibold text-lg">
                Kumbura Hospitality
              </div>
              <div className="text-gray-400 font-semibold text-lg">
                Siridantha Constructions
              </div>
              <div className="text-gray-400 font-semibold text-lg">
                Income Communications Centre
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Headline */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                Comprehensive solutions for a digitally resilient enterprise.
              </h2>
            </motion.div>

            {/* Right Grid */}
            <div className="grid grid-cols-1 gap-6">
              {/* Card A */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#A3D950]/10 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-[#A3D950]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Managed Services Operations Centre
                      </h3>
                      <p className="text-gray-600">
                        24/7 intelligent automation and security support.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Card B */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Card hover>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#A3D950]/10 p-3 rounded-lg">
                      <Activity className="w-6 h-6 text-[#A3D950]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Next-Gen Cyber Security
                      </h3>
                      <p className="text-gray-600">
                        Partnering with world-class vendors for layered defense
                        against DDoS and Malware.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}