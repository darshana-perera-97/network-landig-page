import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (mock)
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#656565]/20 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#d5d5d5] mb-6">
            Get in <span className="text-[#c0ff6b]">Touch</span>
          </h1>
          <p className="text-xl text-[#d5d5d5] max-w-3xl mx-auto">
            Ready to transform your IT infrastructure? Let's start a conversation about your needs
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#d5d5d5] mb-8">
                Contact <span className="text-[#c0ff6b]">Information</span>
              </h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#c0ff6b] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-black" />
                  </div>
                  <div>
                    <h3 className="text-[#d5d5d5] font-bold mb-1">Address</h3>
                    <p className="text-[#d5d5d5]">123 Network Street</p>
                    <p className="text-[#d5d5d5]">Tech City, TC 12345</p>
                    <p className="text-[#d5d5d5]">United States</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#c0ff6b] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-black" />
                  </div>
                  <div>
                    <h3 className="text-[#d5d5d5] font-bold mb-1">Phone</h3>
                    <p className="text-[#d5d5d5]">+1 (555) 123-4567</p>
                    <p className="text-[#d5d5d5]">Mon-Fri: 9am - 6pm EST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#c0ff6b] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-black" />
                  </div>
                  <div>
                    <h3 className="text-[#d5d5d5] font-bold mb-1">Email</h3>
                    <p className="text-[#d5d5d5]">info@elementnetwork.com</p>
                    <p className="text-[#d5d5d5]">support@elementnetwork.com</p>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-[#656565]/10 border border-[#656565] rounded-lg p-6">
                <h3 className="text-xl font-bold text-[#d5d5d5] mb-4">Office Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-[#d5d5d5]">
                    <span>Monday - Friday</span>
                    <span className="text-[#c0ff6b]">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between text-[#d5d5d5]">
                    <span>Saturday</span>
                    <span className="text-[#c0ff6b]">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between text-[#d5d5d5]">
                    <span>Sunday</span>
                    <span className="text-[#656565]">Closed</span>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-8 bg-[#656565]/20 border border-[#656565] rounded-lg h-64 flex items-center justify-center">
                <p className="text-[#d5d5d5]">Map Location</p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-[#656565]/10 border border-[#656565] rounded-lg p-8">
                <h2 className="text-3xl font-bold text-[#d5d5d5] mb-8">
                  Send us a <span className="text-[#c0ff6b]">Message</span>
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-[#d5d5d5] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-black border border-[#656565] rounded-lg px-4 py-3 text-[#d5d5d5] focus:outline-none focus:border-[#c0ff6b] transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[#d5d5d5] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-black border border-[#656565] rounded-lg px-4 py-3 text-[#d5d5d5] focus:outline-none focus:border-[#c0ff6b] transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-[#d5d5d5] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-black border border-[#656565] rounded-lg px-4 py-3 text-[#d5d5d5] focus:outline-none focus:border-[#c0ff6b] transition-colors"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-[#d5d5d5] mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-black border border-[#656565] rounded-lg px-4 py-3 text-[#d5d5d5] focus:outline-none focus:border-[#c0ff6b] transition-colors"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-[#d5d5d5] mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-black border border-[#656565] rounded-lg px-4 py-3 text-[#d5d5d5] focus:outline-none focus:border-[#c0ff6b] transition-colors"
                    >
                      <option value="">Select a service</option>
                      <option value="infrastructure">Network Infrastructure</option>
                      <option value="cloud">Cloud Solutions</option>
                      <option value="security">Cybersecurity</option>
                      <option value="datacenter">Data Center Services</option>
                      <option value="managed">Managed Services</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[#d5d5d5] mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full bg-black border border-[#656565] rounded-lg px-4 py-3 text-[#d5d5d5] focus:outline-none focus:border-[#c0ff6b] transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#c0ff6b] text-black py-4 rounded-lg hover:bg-[#a8e055] transition-colors flex items-center justify-center gap-2"
                  >
                    Send Message
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#656565]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-4">
              Frequently Asked <span className="text-[#c0ff6b]">Questions</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "What is your response time for support requests?",
                answer: "We provide 24/7 support with a guaranteed response time of under 1 hour for critical issues.",
              },
              {
                question: "Do you offer customized solutions?",
                answer: "Yes! We tailor all our solutions to meet your specific business needs and requirements.",
              },
              {
                question: "What industries do you serve?",
                answer: "We serve clients across various industries including finance, healthcare, retail, manufacturing, and technology.",
              },
              {
                question: "Do you provide ongoing maintenance and support?",
                answer: "Absolutely. We offer comprehensive managed services with 24/7 monitoring and support.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-black border border-[#656565] rounded-lg p-6 hover:border-[#c0ff6b] transition-colors"
              >
                <h3 className="text-xl font-bold text-[#d5d5d5] mb-3">{faq.question}</h3>
                <p className="text-[#d5d5d5]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
