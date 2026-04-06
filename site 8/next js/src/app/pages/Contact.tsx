import { useState } from "react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to transform your network infrastructure? Contact us today
              and let's discuss your requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <Card>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Send us a message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#A3D950] focus:ring-2 focus:ring-[#A3D950]/20 transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#A3D950] focus:ring-2 focus:ring-[#A3D950]/20 transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#A3D950] focus:ring-2 focus:ring-[#A3D950]/20 transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  {submitted && (
                    <div className="bg-[#A3D950]/10 border border-[#A3D950]/20 rounded-lg p-4 text-center">
                      <p className="text-[#7bb32e] font-medium">
                        Thank you! We'll get back to you soon.
                      </p>
                    </div>
                  )}

                  <Button type="submit" variant="primary" showArrow>
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <Card>
                <div className="flex items-start gap-4">
                  <div className="bg-[#A3D950]/10 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-[#A3D950]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:info@element-networks.com"
                      className="text-gray-600 hover:text-[#A3D950] transition-colors"
                    >
                      info@element-networks.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-start gap-4">
                  <div className="bg-[#A3D950]/10 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-[#A3D950]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      Phone
                    </h3>
                    <a
                      href="tel:02522"
                      className="text-gray-600 hover:text-[#A3D950] transition-colors"
                    >
                      025 22
                    </a>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-start gap-4">
                  <div className="bg-[#A3D950]/10 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-[#A3D950]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      Coverage
                    </h3>
                    <p className="text-gray-600">
                      Island-wide network and security solutions
                    </p>
                  </div>
                </div>
              </Card>

              {/* Business Hours */}
              <Card className="bg-gray-50">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Business Hours
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="text-gray-900 font-medium">
                      9:00 AM - 6:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">24/7 Support</span>
                    <span className="text-[#A3D950] font-medium">Available</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gray-200 rounded-xl h-96 flex items-center justify-center">
            <p className="text-gray-500">
              Service Coverage: Island-wide Network Solutions
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
