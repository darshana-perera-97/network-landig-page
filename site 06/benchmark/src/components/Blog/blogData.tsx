import { Blog } from "@/types/blog";

const blogData: Blog[] = [
  {
    id: 1,
    title: "Corporate LAN/WAN Upgrade",
    paragraph:
      "Designed and deployed a modern LAN/WAN with VLAN segmentation, firewall security, and wireless coverage for a multi-branch enterprise.",
    image: "/images/blog/blog-01.jpg",
    author: {
      name: "Ceylon Holdings PLC",
      
      designation: "Enterprise Conglomerate"
    },
    tags: ["LAN/WAN"],
    publishDate: "2026",
  },
  {
    id: 2,
    title: "Data Center Network Implementation",
    paragraph:
      "Implemented high-availability switching and routing with redundant links, firewall clusters, and optimized cabling for a medium-scale data center.",
    image: "/images/blog/blog-02.jpg",
    author: {
      name: "Lanka Data Hub",
   
      designation: "Data Center Operator"
    },
    tags: ["Data Center"],
    publishDate: "2026",
  },
  {
    id: 3,
    title: "Multi-Location VPN Deployment",
    paragraph:
      "Connected regional offices using secure IPsec tunnels with centralized network management and performance monitoring.",
    image: "/images/blog/blog-03.jpg",
    author: {
      name: "Southern Retail Group",
    
      designation: "Multi-Branch Retail Network"
    },
    tags: ["VPN"],
    publishDate: "2026",
  },
  {
    id: 4,
    title: "Firewall Migration and Security Hardening",
    paragraph: "Upgraded legacy firewalls to next-gen solutions, applied enterprise-grade security policies, and improved threat visibility.",
    image: "/images/blog/blog-01.jpg",
    tags: ["Security"],
    publishDate: "2026",
    author: {
      name: "FinServe Capital",
      designation: "Financial Services"
    }
  },
  {
    id: 5,
    title: "Structured Cabling Infrastructure",
    paragraph: "Completed full fiber and UTP cabling for a new office building, including rack installation, patching, and certification testing.",
    image: "/images/blog/blog-02.jpg",
    tags: ["Cabling"],
    publishDate: "2026",
    author: {
      name: "Metro Office Park",
   
      designation: "Commercial Real Estate"
    }
  },
];
export default blogData;
