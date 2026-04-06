import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink } from "lucide-react";
import { useState } from "react";

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Infrastructure", "Cloud", "Security", "Managed Services"];

  const projects = [
    {
      title: "Global Banking Network",
      category: "Infrastructure",
      client: "Major Financial Institution",
      description: "Designed and implemented a secure, high-performance network infrastructure across 50+ branches.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwdGVjaG5vbG9neSUyMHNlcnZlcnN8ZW58MXx8fHwxNzc0MzMwMzA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      results: ["99.99% uptime achieved", "40% reduction in network latency", "Enhanced security compliance"],
    },
    {
      title: "Enterprise Cloud Migration",
      category: "Cloud",
      client: "Tech Startup",
      description: "Seamless migration of legacy systems to AWS cloud infrastructure with zero downtime.",
      image: "https://images.unsplash.com/photo-1681321570365-df53da7dbaa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbmV0d29yayUyMGNvbm5lY3Rpb258ZW58MXx8fHwxNzc0MzAyMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      results: ["Zero downtime migration", "30% cost reduction", "Improved scalability"],
    },
    {
      title: "Cybersecurity Overhaul",
      category: "Security",
      client: "Healthcare Provider",
      description: "Comprehensive security audit and implementation of advanced threat protection systems.",
      image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1080&fit=crop",
      results: ["HIPAA compliance achieved", "Zero security incidents", "Enhanced threat detection"],
    },
    {
      title: "24/7 Network Operations",
      category: "Managed Services",
      client: "E-commerce Platform",
      description: "Round-the-clock monitoring and management of critical network infrastructure.",
      image: "https://images.unsplash.com/photo-1768796371784-3ad0bf2723a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NDIzOTYzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      results: ["99.95% uptime", "50% reduction in incidents", "Faster incident response"],
    },
    {
      title: "Data Center Modernization",
      category: "Infrastructure",
      client: "Manufacturing Company",
      description: "Complete redesign and upgrade of data center infrastructure for improved efficiency.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwdGVjaG5vbG9neSUyMHNlcnZlcnN8ZW58MXx8fHwxNzc0MzMwMzA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      results: ["60% energy savings", "Improved redundancy", "Enhanced cooling efficiency"],
    },
    {
      title: "Hybrid Cloud Architecture",
      category: "Cloud",
      client: "Retail Chain",
      description: "Design and implementation of hybrid cloud solution balancing on-premise and cloud resources.",
      image: "https://images.unsplash.com/photo-1681321570365-df53da7dbaa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbmV0d29yayUyMGNvbm5lY3Rpb258ZW58MXx8fHwxNzc0MzAyMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      results: ["Flexible scalability", "Cost optimization", "Business continuity"],
    },
  ];

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#656565]/20 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#d5d5d5] mb-6">
            Our <span className="text-[#c0ff6b]">Portfolio</span>
          </h1>
          <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
            Explore our successful projects and see how we've helped businesses transform their IT infrastructure
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-[#656565]/10 sticky top-16 z-40 border-b border-[#656565]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg transition-colors ${
                  selectedCategory === category
                    ? "bg-[#c0ff6b] text-black"
                    : "bg-[#656565]/20 text-[#d5d5d5] hover:bg-[#656565]/40"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="bg-[#656565]/10 border border-[#656565] rounded-lg overflow-hidden hover:border-[#c0ff6b] transition-all group"
              >
                <div className="relative overflow-hidden h-64">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-[#c0ff6b] text-black px-3 py-1 rounded-full text-sm">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#d5d5d5] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-[#c0ff6b] text-sm mb-4">{project.client}</p>
                  <p className="text-[#d5d5d5] mb-6">
                    {project.description}
                  </p>
                  <div className="space-y-2 mb-6">
                    <p className="text-[#d5d5d5] font-bold">Key Results:</p>
                    <ul className="space-y-1">
                      {project.results.map((result, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[#d5d5d5] text-sm">
                          <span className="text-[#c0ff6b] mt-1">✓</span>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="flex items-center gap-2 text-[#c0ff6b] hover:gap-3 transition-all">
                    View Case Study
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-[#656565]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-4">
              Client <span className="text-[#c0ff6b]">Testimonials</span>
            </h2>
            <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Element Network transformed our IT infrastructure completely. Their expertise and dedication are unmatched.",
                author: "John Smith",
                role: "CTO, Tech Corp",
              },
              {
                quote: "The migration to cloud was seamless thanks to Element Network. They exceeded all our expectations.",
                author: "Maria Garcia",
                role: "IT Director, Retail Plus",
              },
              {
                quote: "Outstanding service and support. Element Network is a true partner in our digital transformation journey.",
                author: "David Lee",
                role: "VP Operations, Finance Co",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-black border border-[#656565] rounded-lg p-8 hover:border-[#c0ff6b] transition-colors"
              >
                <p className="text-[#d5d5d5] mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#c0ff6b] rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-lg">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-[#d5d5d5] font-bold">{testimonial.author}</p>
                    <p className="text-[#c0ff6b] text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-6">
            Ready to Start Your <span className="text-[#c0ff6b]">Project</span>?
          </h2>
          <p className="text-xl text-[#d5d5d5] mb-8">
            Let's discuss how we can help transform your IT infrastructure
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#c0ff6b] text-black px-8 py-4 rounded-lg hover:bg-[#a8e055] transition-colors"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </div>
  );
}
