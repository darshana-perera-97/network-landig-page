import { Card } from "../components/Card";
import { Users, Target, Zap, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              About Element Networks
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              We are a team of brilliant minds dedicated to delivering
              intelligent automation and transformational network solutions
              that empower businesses across the island.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Element Networks is committed to providing comprehensive
                network, wireless, and security solutions that transform how
                organizations operate in the digital age.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Through intelligent automation, world-class partnerships, and
                24/7 support, we ensure your infrastructure is secure,
                resilient, and ready for the future.
              </p>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1524508762098-fd966ffb6ef9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHRlYW18ZW58MXx8fHwxNzc0OTMxNzI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team collaboration"
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card hover>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#A3D950]/10 rounded-lg mb-4">
                  <Target className="w-6 h-6 text-[#A3D950]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Excellence
                </h3>
                <p className="text-sm text-gray-600">
                  Committed to delivering the highest quality solutions
                </p>
              </div>
            </Card>

            <Card hover>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#A3D950]/10 rounded-lg mb-4">
                  <Zap className="w-6 h-6 text-[#A3D950]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Innovation
                </h3>
                <p className="text-sm text-gray-600">
                  Leveraging cutting-edge technology for modern challenges
                </p>
              </div>
            </Card>

            <Card hover>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#A3D950]/10 rounded-lg mb-4">
                  <Users className="w-6 h-6 text-[#A3D950]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Partnership
                </h3>
                <p className="text-sm text-gray-600">
                  Building long-term relationships with our clients
                </p>
              </div>
            </Card>

            <Card hover>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#A3D950]/10 rounded-lg mb-4">
                  <TrendingUp className="w-6 h-6 text-[#A3D950]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Growth
                </h3>
                <p className="text-sm text-gray-600">
                  Continuously evolving to meet emerging needs
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Network Growth Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#A3D950] mb-2">
                  500+
                </div>
                <p className="text-gray-600">Networks Deployed</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#A3D950] mb-2">
                  99.9%
                </div>
                <p className="text-gray-600">Uptime Guarantee</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#A3D950] mb-2">
                  24/7
                </div>
                <p className="text-gray-600">Support Coverage</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
            Brilliant Minds Behind Element Networks
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Our team consists of certified network engineers, security
            specialists, and automation experts dedicated to your success.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center">
                <div className="w-32 h-32 mx-auto bg-gray-200 rounded-full border border-gray-300 mb-4"></div>
                <p className="text-sm font-medium text-gray-900">
                  Team Member {i}
                </p>
                <p className="text-xs text-gray-600">Senior Engineer</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
