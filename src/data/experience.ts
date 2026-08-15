export interface Role {
  id: string;
  company: string;
  title: string;
  period: string;
  emphasis?: boolean;
  technical?: boolean;
  points: string[];
}

export const EXPERIENCE: Role[] = [
  {
    id: "bestbuy",
    company: "BEST BUY",
    title: "Sales Advisor / Technical Support",
    period: "Oct 2025 – Mar 2026",
    emphasis: true,
    technical: true,
    points: [
      "PC / laptop / mobile troubleshooting",
      "Hardware & software issue resolution",
      "Malware & performance assistance",
      "Device setup & configuration",
      "Windows troubleshooting",
      "Basic macOS troubleshooting",
      "Wi-Fi / connectivity",
      "Drivers & peripherals",
      "Customer technical education",
      "Service-interaction documentation",
    ],
  },
  {
    id: "freelance",
    company: "FREELANCE IT SUPPORT",
    title: "Independent Technician",
    period: "Ongoing",
    technical: true,
    points: [
      "Windows troubleshooting",
      "Network connectivity",
      "Wi-Fi, DNS, latency",
      "Malware & performance",
      "Software installation",
      "Remote & in-person support",
      "User education",
    ],
  },
  {
    id: "ebonysteel",
    company: "EBONY STEEL STUDIOS",
    title: "Website / E-Commerce / Business Operations Support",
    period: "2020 – Present",
    technical: true,
    points: [
      "Shopify operations",
      "Website updates",
      "Product listings",
      "Inventory / POS",
      "Customer support",
      "Digital workflows",
      "Technical website issue resolution",
    ],
  },
];
