import { Users, Target, Headphones } from 'lucide-react';

export function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-6xl text-slate-900 mb-6 tracking-tight">
              About Element Networks
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed">
              We specialize in comprehensive network assessment, design, and
              implementation services to meet your business requirements and
              future growth.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Target className="w-8 h-8 text-slate-700" />
                <h2 className="text-3xl text-slate-900">Our Mission</h2>
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">
                Delivering transformational wide range of network, wireless and
                security solutions, technologies and services to public and
                private sector organizations across island wide.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We combine highly secure infrastructure, advanced cyber security,
                and intelligent automation all supported by our Managed Services
                Operations Centre to create resilient, future-proof networks.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc3MzY2MDE4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional Team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Focus */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <Users className="w-12 h-12 text-slate-700" />
            </div>
            <h2 className="text-3xl lg:text-4xl text-slate-900 mb-4 tracking-tight">
              Brilliant Minds, Exceptional Results
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Our team brings together industry experts, certified engineers, and
              security specialists dedicated to delivering world-class network
              solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl text-slate-900 mb-3">Expertise</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our certified professionals bring decades of combined experience in
                network design, implementation, and security.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl text-slate-900 mb-3">Innovation</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We stay ahead of emerging technologies to provide cutting-edge
                solutions that prepare you for tomorrow's challenges.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl text-slate-900 mb-3">Commitment</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                From initial consultation to ongoing support, we're dedicated to
                your success at every stage of your network journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MSOC Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1772306814076-ff65f53ac438?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXRhJTIwY2VudGVyJTIwaW5mcmFzdHJ1Y3R1cmV8ZW58MXx8fHwxNzczNjcwOTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Operations Center"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Headphones className="w-8 h-8 text-slate-700" />
                <h2 className="text-3xl text-slate-900">
                  Managed Services Operations Centre
                </h2>
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">
                Our state-of-the-art MSOC provides 24/7 monitoring, management, and
                support for your critical network infrastructure.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-slate-700 rounded-full mt-2" />
                  <p className="text-sm text-slate-600">
                    Proactive monitoring and issue resolution
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-slate-700 rounded-full mt-2" />
                  <p className="text-sm text-slate-600">
                    Real-time threat detection and response
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-slate-700 rounded-full mt-2" />
                  <p className="text-sm text-slate-600">
                    Continuous performance optimization
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-slate-700 rounded-full mt-2" />
                  <p className="text-sm text-slate-600">
                    Dedicated technical support team
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
