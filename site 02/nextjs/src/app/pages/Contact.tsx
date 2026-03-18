import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
              Contact <span className="text-[#FF0000]">Us</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 leading-relaxed">
              Ready to transform your infrastructure? Get in touch with our security experts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <h2 className="mb-8 text-3xl font-black text-white uppercase tracking-wider">
                Get In Touch
              </h2>

              <div className="space-y-8">
                {/* Email */}
                <div className="group">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 rounded bg-[#FF0000]/10 p-3 ring-1 ring-[#8B0000] group-hover:ring-[#FF0000] transition-all duration-300">
                      <Mail className="h-5 w-5 text-[#FF0000]" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-sm font-bold text-white/60 uppercase tracking-wider">
                        Email
                      </h3>
                      <a
                        href="mailto:info@element-networks.com"
                        className="text-lg font-medium text-white hover:text-[#FF0000] transition-colors"
                      >
                        info@element-networks.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="group">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 rounded bg-[#FF0000]/10 p-3 ring-1 ring-[#8B0000] group-hover:ring-[#FF0000] transition-all duration-300">
                      <Phone className="h-5 w-5 text-[#FF0000]" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-sm font-bold text-white/60 uppercase tracking-wider">
                        Phone
                      </h3>
                      <a
                        href="tel:02522"
                        className="text-lg font-medium text-white hover:text-[#FF0000] transition-colors"
                      >
                        025 22
                      </a>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="group">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 rounded bg-[#FF0000]/10 p-3 ring-1 ring-[#8B0000] group-hover:ring-[#FF0000] transition-all duration-300">
                      <MapPin className="h-5 w-5 text-[#FF0000]" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-sm font-bold text-white/60 uppercase tracking-wider">
                        Operations Centre
                      </h3>
                      <p className="text-lg font-medium text-white">
                        Available 24/7/365
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Notice */}
              <div className="mt-12 rounded border border-[#8B0000]/30 bg-[#121212] p-6">
                <h3 className="mb-3 text-sm font-bold text-[#FF0000] uppercase tracking-wider">
                  Security Notice
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  All communications are encrypted and handled with strict confidentiality. 
                  For urgent security incidents, please call our 24/7 hotline immediately.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-bold text-white uppercase tracking-wider"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full rounded border bg-[#121212]/50 px-4 py-3 text-white placeholder:text-white/30 outline-none transition-all duration-300 ${
                        focusedField === "name"
                          ? "border-[#FF0000] shadow-[0_0_20px_rgba(255,0,0,0.3)]"
                          : "border-[#8B0000]/30 hover:border-[#8B0000]"
                      }`}
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-bold text-white uppercase tracking-wider"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full rounded border bg-[#121212]/50 px-4 py-3 text-white placeholder:text-white/30 outline-none transition-all duration-300 ${
                        focusedField === "email"
                          ? "border-[#FF0000] shadow-[0_0_20px_rgba(255,0,0,0.3)]"
                          : "border-[#8B0000]/30 hover:border-[#8B0000]"
                      }`}
                      placeholder="john@company.com"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-bold text-white uppercase tracking-wider"
                    >
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("company")}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full rounded border bg-[#121212]/50 px-4 py-3 text-white placeholder:text-white/30 outline-none transition-all duration-300 ${
                        focusedField === "company"
                          ? "border-[#FF0000] shadow-[0_0_20px_rgba(255,0,0,0.3)]"
                          : "border-[#8B0000]/30 hover:border-[#8B0000]"
                      }`}
                      placeholder="Your Company"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-bold text-white uppercase tracking-wider"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full rounded border bg-[#121212]/50 px-4 py-3 text-white placeholder:text-white/30 outline-none transition-all duration-300 ${
                        focusedField === "phone"
                          ? "border-[#FF0000] shadow-[0_0_20px_rgba(255,0,0,0.3)]"
                          : "border-[#8B0000]/30 hover:border-[#8B0000]"
                      }`}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label
                    htmlFor="service"
                    className="mb-2 block text-sm font-bold text-white uppercase tracking-wider"
                  >
                    Service Interest *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("service")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full rounded border bg-[#121212]/50 px-4 py-3 text-white outline-none transition-all duration-300 ${
                      focusedField === "service"
                        ? "border-[#FF0000] shadow-[0_0_20px_rgba(255,0,0,0.3)]"
                        : "border-[#8B0000]/30 hover:border-[#8B0000]"
                    }`}
                  >
                    <option value="" className="bg-[#121212]">Select a service...</option>
                    <option value="network" className="bg-[#121212]">Network Services</option>
                    <option value="security" className="bg-[#121212]">Cyber Security</option>
                    <option value="ndr" className="bg-[#121212]">NDR Solutions</option>
                    <option value="cabling" className="bg-[#121212]">Structured Cabling</option>
                    <option value="consulting" className="bg-[#121212]">Professional Services</option>
                    <option value="custom" className="bg-[#121212]">Custom Solutions</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-bold text-white uppercase tracking-wider"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full rounded border bg-[#121212]/50 px-4 py-3 text-white placeholder:text-white/30 outline-none transition-all duration-300 resize-none ${
                      focusedField === "message"
                        ? "border-[#FF0000] shadow-[0_0_20px_rgba(255,0,0,0.3)]"
                        : "border-[#8B0000]/30 hover:border-[#8B0000]"
                    }`}
                    placeholder="Tell us about your infrastructure and security needs..."
                  />
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    className="group w-full md:w-auto inline-flex items-center justify-center gap-3 rounded px-8 py-4 bg-[#FF0000] font-bold tracking-wide text-white text-lg shadow-[0_0_30px_rgba(255,0,0,0.6)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(255,0,0,0.9)] hover:scale-105"
                  >
                    <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    SEND MESSAGE
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
