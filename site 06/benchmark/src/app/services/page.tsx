import Breadcrumb from "@/components/Common/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Element Network",
  description:
    "Deep overview of enterprise networking services from design and deployment to security and managed support.",
};

const services = [
  {
    title: "Enterprise Network Assessment and Architecture",
    details:
      "We begin with a full technical and operational assessment of your current network, business goals, and risk posture. Based on this, we design a resilient architecture that supports growth, uptime, and security compliance.",
    highlights: [
      "Current-state topology and performance analysis",
      "Capacity planning for branch, campus, and data center environments",
      "Segmentation strategy for performance and security",
      "Roadmap for phased implementation with minimum downtime",
    ],
  },
  {
    title: "LAN and WAN Implementation",
    details:
      "Our implementation team deploys secure and scalable LAN/WAN solutions with clear change-control and validation processes. We optimize routing behavior, traffic flow, and failover to keep your operations stable.",
    highlights: [
      "Core, distribution, and access layer rollout",
      "VLAN, routing, and QoS configuration",
      "Branch connectivity and secure site-to-site integration",
      "Testing, documentation, and knowledge transfer",
    ],
  },
  {
    title: "Firewall and Network Security Engineering",
    details:
      "Security is built into every layer of our solutions. We deploy and harden firewall environments, establish policy governance, and reduce exposure with practical enterprise controls.",
    highlights: [
      "Firewall design, migration, and policy tuning",
      "Network hardening and attack-surface reduction",
      "Secure remote access and identity-based controls",
      "Threat visibility and rule-review best practices",
    ],
  },
  {
    title: "Wireless and Branch Modernization",
    details:
      "We design high-density wireless and branch connectivity solutions that improve user experience while maintaining secure access standards across distributed teams.",
    highlights: [
      "Enterprise Wi-Fi planning and coverage optimization",
      "Controller and access policy configuration",
      "Guest, staff, and critical network separation",
      "Performance tuning for voice, video, and cloud traffic",
    ],
  },
  {
    title: "Cloud and Data Center Networking",
    details:
      "Element Network integrates on-premises and cloud workloads with robust connectivity models. We design data center and hybrid-cloud paths for high availability and predictable performance.",
    highlights: [
      "Data center core and redundancy design",
      "Hybrid connectivity and secure cloud integration",
      "Low-latency path optimization for critical apps",
      "Migration support and post-cutover validation",
    ],
  },
  {
    title: "Structured Cabling and Managed Support",
    details:
      "From physical infrastructure to ongoing operations, we provide the foundation and support model needed for long-term reliability and business continuity.",
    highlights: [
      "Fiber and copper structured cabling systems",
      "Rack, patching, and standards-based labeling",
      "Preventive checks and performance audits",
      "Remote/on-site support and incident response guidance",
    ],
  },
];

const ServicesPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Services"
        description={[
          "Element Network provides end-to-end networking services for organizations that require secure, scalable, and high-performance infrastructure.",
          "Our delivery model combines technical depth, practical implementation, and long-term operational support so your network remains business-ready at every stage.",
        ]}
      />

      <section className="pb-16 pt-10 md:pb-20 md:pt-14 lg:pb-28 lg:pt-16">
        <div className="container">
          <div className="grid gap-7 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-xs border border-body-color/20 bg-white p-6 shadow-one dark:border-white/10 dark:bg-gray-dark sm:p-7"
              >
                <h2 className="mb-3 text-2xl font-bold text-black dark:text-white">
                  {service.title}
                </h2>
                <p className="mb-4 text-base leading-relaxed text-body-color">
                  {service.details}
                </p>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
                  Key Deliverables
                </h3>
                <ul className="space-y-2">
                  {service.highlights.map((item) => (
                    <li key={item} className="text-body-color text-sm leading-relaxed">
                      - {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
