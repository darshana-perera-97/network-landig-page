import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Target, Eye, Award, Users } from "lucide-react";

export function About() {
  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "To empower businesses with cutting-edge network solutions that drive innovation and growth.",
    },
    {
      icon: Eye,
      title: "Vision",
      description: "To be the leading provider of network infrastructure solutions globally.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in everything we do, ensuring superior quality and reliability.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your success is our priority. We build lasting partnerships through dedication and support.",
    },
  ];

  const team = [
    { name: "Sarah Johnson", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
    { name: "Michael Chen", role: "CTO", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
    { name: "Emily Rodriguez", role: "Head of Operations", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop" },
    { name: "David Kim", role: "Lead Network Engineer", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop" },
  ];

  const milestones = [
    { year: "2015", event: "Company Founded" },
    { year: "2017", event: "Reached 100+ Clients" },
    { year: "2019", event: "International Expansion" },
    { year: "2021", event: "Industry Award Winner" },
    { year: "2023", event: "500+ Projects Completed" },
    { year: "2026", event: "Leading Market Position" },
  ];

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#656565]/20 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-[#d5d5d5] mb-6">
              About <span className="text-[#c0ff6b]">Element Network</span>
            </h1>
            <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
              Building the digital infrastructure that powers businesses worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-6">
                Our <span className="text-[#c0ff6b]">Story</span>
              </h2>
              <p className="text-lg text-[#d5d5d5] mb-6">
                Founded in 2015, Element Network began with a simple mission: to make enterprise-grade 
                network solutions accessible to businesses of all sizes. What started as a small team 
                of passionate network engineers has grown into a leading provider of IT infrastructure services.
              </p>
              <p className="text-lg text-[#d5d5d5] mb-6">
                Over the years, we've worked with hundreds of clients across various industries, 
                helping them build robust, secure, and scalable network infrastructures. Our commitment 
                to excellence and innovation has earned us recognition as a trusted partner in digital transformation.
              </p>
              <p className="text-lg text-[#d5d5d5]">
                Today, Element Network serves clients globally, with a team of over 50 certified 
                professionals dedicated to delivering exceptional results. We continue to evolve and 
                adapt to the changing technology landscape, ensuring our clients stay ahead of the curve.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-[#c0ff6b]/20 rounded-lg blur-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1768796371784-3ad0bf2723a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NDIzOTYzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern workspace"
                className="relative rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#656565]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-4">
              Our <span className="text-[#c0ff6b]">Values</span>
            </h2>
            <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-black border border-[#656565] rounded-lg p-8 hover:border-[#c0ff6b] transition-colors text-center"
              >
                <div className="w-16 h-16 bg-[#c0ff6b] rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon size={32} className="text-black" />
                </div>
                <h3 className="text-2xl font-bold text-[#d5d5d5] mb-4">
                  {value.title}
                </h3>
                <p className="text-[#d5d5d5]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-4">
              Our <span className="text-[#c0ff6b]">Journey</span>
            </h2>
            <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
              Key milestones in our growth story
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#656565]"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-12 text-right" : "pl-12"}`}>
                    <div className="bg-[#656565]/10 border border-[#656565] rounded-lg p-6 hover:border-[#c0ff6b] transition-colors">
                      <div className="text-3xl font-bold text-[#c0ff6b] mb-2">
                        {milestone.year}
                      </div>
                      <div className="text-lg text-[#d5d5d5]">
                        {milestone.event}
                      </div>
                    </div>
                  </div>
                  <div className="w-6 h-6 bg-[#c0ff6b] rounded-full border-4 border-black z-10"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-[#656565]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-4">
              Meet Our <span className="text-[#c0ff6b]">Leadership</span>
            </h2>
            <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
              The experts driving our vision forward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-black border border-[#656565] rounded-lg overflow-hidden hover:border-[#c0ff6b] transition-colors"
              >
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-[#d5d5d5] mb-2">
                    {member.name}
                  </h3>
                  <p className="text-[#c0ff6b]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#c0ff6b] to-[#a8e055] rounded-2xl p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "500+", label: "Projects Completed" },
                { number: "200+", label: "Happy Clients" },
                { number: "50+", label: "Team Members" },
                { number: "99.9%", label: "Uptime Guarantee" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-black mb-2">
                    {stat.number}
                  </div>
                  <div className="text-black">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
