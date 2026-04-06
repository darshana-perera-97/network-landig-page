import Breadcrumb from "@/components/Common/Breadcrumb";
import brandsData from "@/components/Brands/brandsData";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partners | Element Network",
  description:
    "Detailed overview of Element Network technology partnerships and collaboration strengths.",
};

const partnerCapabilities: Record<string, string[]> = {
  Cisco: [
    "Enterprise switching and routing architecture",
    "Campus and branch standardization programs",
    "Scalable infrastructure for business-critical operations",
  ],
  "HPE Aruba": [
    "Secure wireless-first campus deployments",
    "Access control for users, devices, and IoT",
    "High-density Wi-Fi for modern workplaces",
  ],
  Fortinet: [
    "Next-generation firewall and secure edge strategy",
    "Segmentation and branch security hardening",
    "Threat visibility and policy governance",
  ],
  Huawei: [
    "Cost-efficient enterprise infrastructure scaling",
    "Core network modernization initiatives",
    "High-performance branch and campus rollouts",
  ],
  Juniper: [
    "Data center and backbone performance optimization",
    "High-availability routing environments",
    "Reliable platforms for mission-critical services",
  ],
  Mikrotik: [
    "Flexible branch and SME network deployments",
    "Practical routing and wireless integration",
    "Budget-conscious scalability for growing organizations",
  ],
};

const PartnersPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Partners"
        description={[
          "Element Network collaborates with trusted global and regional technology vendors to deliver proven enterprise outcomes.",
          "These partnerships enable us to design validated architectures, reduce deployment risk, and ensure long-term support quality for our clients.",
        ]}
      />

      <section className="pb-16 pt-10 md:pb-20 md:pt-14 lg:pb-28 lg:pt-16">
        <div className="container">
          <div className="mb-8 rounded-xs bg-gray-light px-8 py-8 dark:bg-gray-dark md:px-10 md:py-10">
            <h2 className="mb-3 text-3xl font-bold text-black dark:text-white">
              Technology Partnership Ecosystem
            </h2>
            <p className="max-w-[920px] text-base leading-relaxed text-body-color">
              Our partner ecosystem allows us to build best-fit solutions across security, switching, routing, wireless, and cloud-connected enterprise environments.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {brandsData.map((brand) => (
              <article
                key={brand.id}
                className="rounded-xs border border-body-color/20 bg-white p-6 shadow-one dark:border-white/10 dark:bg-gray-dark sm:p-7"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="relative h-12 w-36">
                    <Image
                      src={brand.image}
                      alt={brand.name}
                      fill
                      className="block object-contain dark:hidden"
                    />
                    <Image
                      src={brand.imageLight}
                      alt={brand.name}
                      fill
                      className="hidden object-contain dark:block"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-black dark:text-white">{brand.name}</h3>
                </div>

                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
                  Collaboration Focus
                </p>
                <ul className="mb-4 space-y-2">
                  {(partnerCapabilities[brand.name] || ["Enterprise network enablement"]).map((item) => (
                    <li key={`${brand.name}-${item}`} className="text-body-color text-sm leading-relaxed">
                      - {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={brand.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary text-sm font-semibold hover:underline"
                >
                  Visit {brand.name}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PartnersPage;
