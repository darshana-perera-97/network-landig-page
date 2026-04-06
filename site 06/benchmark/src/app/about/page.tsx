import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Element Network",
  description:
    "Learn about Element Network's mission, vision, and enterprise networking expertise.",
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="About Us"
        description={[
          "Element Network is a professional enterprise networking solutions provider dedicated to delivering secure, scalable, and resilient IT infrastructure for modern businesses. We specialize in designing, implementing, and managing high-performance network environments that enable organizations to operate smarter, faster, and more securely.",
          "With expertise across switching, routing, firewalls, wireless technologies, cloud networking, and structured cabling, we combine industry best practices with cutting-edge solutions to build networks that grow with your business. Our approach is centered on reliability, efficiency, and future-ready engineering, ensuring your connectivity stays strong and your operations stay uninterrupted.",
          "At Element Network, we believe that every business deserves a network foundation that is robust, protected, and optimized for long-term performance. From initial consultation to ongoing support, we work closely with our clients to deliver customized solutions that meet real industry demands and deliver measurable value.",
          "Whether you are upgrading your existing infrastructure, enhancing network security, or building a new enterprise network from the ground up, Element Network is your trusted partner for excellence in connectivity.",
        ]}
      />
      <AboutSectionOne />
      <AboutSectionTwo />
    </>
  );
};

export default AboutPage;
