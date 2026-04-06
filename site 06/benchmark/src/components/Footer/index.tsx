import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="relative z-10 bg-white pt-16 dark:bg-gray-dark md:pt-20 lg:pt-24">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4 md:w-1/2 lg:w-4/12">
            <div className="mb-12 max-w-[360px] lg:mb-16">
              <Link href="/" className="mb-8 inline-block">
                <Image
                  src="/images/logo/logo-2.svg"
                  alt="Element Network logo"
                  className="w-full dark:hidden"
                  width={280}
                  height={64}
                />
                <Image
                  src="/images/logo/logo.svg"
                  alt="Element Network logo"
                  className="hidden w-full dark:block"
                  width={280}
                  height={64}
                />
              </Link>
              <p className="mb-5 text-base leading-relaxed text-body-color dark:text-body-color-dark">
                Element Network provides secure, scalable, and reliable
                enterprise networking solutions for modern businesses.
              </p>
              <p className="text-body-color text-sm dark:text-body-color-dark">
                "Connecting Enterprises with Smarter Networks."
              </p>
            </div>
          </div>

          <div className="w-full px-4 sm:w-1/2 lg:w-2/12">
            <div className="mb-12 lg:mb-16">
              <h2 className="mb-8 text-xl font-bold text-black dark:text-white">
                Services
              </h2>
              <ul>
                <li className="mb-3 text-base text-body-color dark:text-body-color-dark">
                  Enterprise Network Design
                </li>
                <li className="mb-3 text-base text-body-color dark:text-body-color-dark">
                  Network Security
                </li>
                <li className="mb-3 text-base text-body-color dark:text-body-color-dark">
                  Firewall Deployment
                </li>
                <li className="text-base text-body-color dark:text-body-color-dark">
                  Cloud and Data Center Networking
                </li>
              </ul>
            </div>
          </div>

          <div className="w-full px-4 sm:w-1/2 lg:w-2/12">
            <div className="mb-12 lg:mb-16">
              <h2 className="mb-8 text-xl font-bold text-black dark:text-white">
                Quick Links
              </h2>
              <ul>
                <li>
                  <Link
                    href="/about"
                    className="mb-3 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#features"
                    className="mb-3 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="mb-3 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark"
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="w-full px-4 md:w-1/2 lg:w-4/12">
            <div className="mb-12 lg:mb-16">
              <h2 className="mb-8 text-xl font-bold text-black dark:text-white">
                Contact Details
              </h2>
              <ul className="space-y-3 text-base text-body-color dark:text-body-color-dark">
                <li>
                  Email: <a href="mailto:thisarumitd@gmail.com">thisarumitd@gmail.com</a>
                </li>
                <li>
                  Phone: <a href="tel:+94767779548">076 777 9548</a>
                </li>
                <li>Contact Person: Maleesha Dissanayaka</li>
                <li>Hours: Monday to Friday, 9:00 AM to 6:00 PM</li>
                <li>Location: Anuradhapura, Sri Lanka</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-linear-to-r from-transparent via-[#D2D8E183] to-transparent dark:via-[#959CB183]" />
        <div className="py-8">
          <p className="text-center text-base text-body-color dark:text-white">
            Copyright {new Date().getFullYear()} Element Network. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
