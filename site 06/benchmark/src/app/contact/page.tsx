import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Element Network",
  description:
    "Contact Element Network for enterprise network planning, implementation, and support services.",
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Contact Us"
        description="Reach Element Network for network design, infrastructure upgrades, cybersecurity improvements, and long-term technical support."
      />
      <Contact />
    </>
  );
};

export default ContactPage;
