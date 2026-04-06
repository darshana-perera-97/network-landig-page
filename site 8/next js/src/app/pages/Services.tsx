import { Card } from "../components/Card";
import {
  Network,
  Wifi,
  Globe,
  Search,
  FileCheck,
  Users,
  BarChart,
  Shield,
  Eye,
  Bell,
  Cable,
  Radio,
} from "lucide-react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features?: string[];
}

function ServiceCard({ icon, title, description, features }: ServiceCardProps) {
  return (
    <Card hover className="h-full">
      <div className="flex flex-col h-full">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-[#A3D950]/10 rounded-lg mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-4 flex-grow">{description}</p>
        {features && features.length > 0 && (
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start">
                <span className="text-[#A3D950] mr-2">•</span>
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}

export function Services() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive network, security, and infrastructure solutions
            designed to transform your digital operations.
          </p>
        </div>
      </section>

      {/* Network Architecture */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Network Architecture
            </h2>
            <p className="text-gray-600">
              Enterprise-grade network infrastructure solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              icon={<Network className="w-6 h-6 text-[#A3D950]" />}
              title="LAN Solutions"
              description="High-performance local area networks designed for reliability and speed."
              features={[
                "Structured cabling design",
                "Switch configuration & optimization",
                "VLAN segmentation",
              ]}
            />
            <ServiceCard
              icon={<Wifi className="w-6 h-6 text-[#A3D950]" />}
              title="WLAN/WiFi"
              description="Seamless wireless connectivity across your entire organization."
              features={[
                "Enterprise WiFi deployment",
                "Coverage optimization",
                "Guest network setup",
              ]}
            />
            <ServiceCard
              icon={<Globe className="w-6 h-6 text-[#A3D950]" />}
              title="WAN Solutions"
              description="Secure wide area network connectivity between multiple locations."
              features={[
                "SD-WAN implementation",
                "MPLS configuration",
                "VPN tunneling",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Assessment & Planning */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Assessment & Planning
            </h2>
            <p className="text-gray-600">
              Professional services to optimize your infrastructure
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              icon={<Search className="w-6 h-6 text-[#A3D950]" />}
              title="Site Survey"
              description="Comprehensive physical and RF site assessments."
            />
            <ServiceCard
              icon={<FileCheck className="w-6 h-6 text-[#A3D950]" />}
              title="Gap Analysis"
              description="Identify vulnerabilities and improvement opportunities."
            />
            <ServiceCard
              icon={<Users className="w-6 h-6 text-[#A3D950]" />}
              title="Consultancy"
              description="Expert guidance for your network strategy."
            />
            <ServiceCard
              icon={<BarChart className="w-6 h-6 text-[#A3D950]" />}
              title="Performance Testing"
              description="Benchmark and optimize network performance."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            <ServiceCard
              icon={<Shield className="w-6 h-6 text-[#A3D950]" />}
              title="Security Assessment"
              description="Comprehensive security posture evaluation."
            />
            <ServiceCard
              icon={<FileCheck className="w-6 h-6 text-[#A3D950]" />}
              title="Compliance Audit"
              description="Ensure regulatory and industry compliance."
            />
            <ServiceCard
              icon={<Network className="w-6 h-6 text-[#A3D950]" />}
              title="Network Design"
              description="Custom architecture planning and design."
            />
          </div>
        </div>
      </section>

      {/* Security & NDR */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Security & NDR
            </h2>
            <p className="text-gray-600">
              Advanced threat detection and response capabilities
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              icon={<Shield className="w-6 h-6 text-[#A3D950]" />}
              title="Network Detection & Response"
              description="Real-time threat detection and automated response."
              features={[
                "AI-powered threat analysis",
                "Behavioral anomaly detection",
                "Automated incident response",
              ]}
            />
            <ServiceCard
              icon={<Eye className="w-6 h-6 text-[#A3D950]" />}
              title="DDoS Protection"
              description="Multi-layered defense against distributed attacks."
              features={[
                "Traffic filtering",
                "Rate limiting",
                "24/7 monitoring",
              ]}
            />
            <ServiceCard
              icon={<Bell className="w-6 h-6 text-[#A3D950]" />}
              title="Malware Defense"
              description="Comprehensive protection against malicious software."
              features={[
                "Endpoint protection",
                "Email filtering",
                "Web gateway security",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Cabling & Infrastructure */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Expert Cabling Infrastructure
            </h2>
            <p className="text-gray-600">
              Professional structured cabling for optimal performance
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              icon={<Cable className="w-6 h-6 text-[#A3D950]" />}
              title="Structured Cabling"
              description="Category 6A and fiber optic cabling installation."
              features={[
                "Data center cabling",
                "Office cabling systems",
                "Cable management",
              ]}
            />
            <ServiceCard
              icon={<Network className="w-6 h-6 text-[#A3D950]" />}
              title="Fiber Optics"
              description="High-speed fiber optic network deployment."
              features={[
                "Single & multi-mode fiber",
                "Fusion splicing",
                "OTDR testing",
              ]}
            />
            <ServiceCard
              icon={<Radio className="w-6 h-6 text-[#A3D950]" />}
              title="Customized Design"
              description="Tailored wireless and wired solutions."
              features={[
                "Heat mapping",
                "Capacity planning",
                "Future-proof design",
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Transform Your Network?
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            Contact us today to discuss your network and security needs.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#A3D950] text-gray-900 font-medium rounded-lg hover:bg-[#8fc240] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>
    </div>
  );
}
