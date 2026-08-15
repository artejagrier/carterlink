import type { Metadata, Viewport } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const SITE_URL = "https://carterlink.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cameron Carter — IT Support, Cybersecurity & Backend Development",
    template: "%s // Carter Link",
  },
  description:
    "Carter Link — the interactive technical portfolio of Cameron Carter. IT support, cybersecurity, network security and backend development. Atlanta-based, remote-ready, connected globally.",
  keywords: [
    "Cameron Carter",
    "IT Support",
    "Technical Support",
    "Cybersecurity",
    "SOC Analyst",
    "Network Security",
    "Backend Developer",
    "Remote IT",
    "Atlanta",
  ],
  authors: [{ name: "Cameron Carter" }],
  creator: "Cameron Carter",
  openGraph: {
    type: "website",
    title: "Cameron Carter — Carter Link",
    description:
      "An interactive technical portfolio you can actually operate. Troubleshoot a ticket, run the terminal, investigate a security alert.",
    url: SITE_URL,
    siteName: "Carter Link",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cameron Carter — Carter Link",
    description:
      "Interactive technical portfolio: IT support, cybersecurity, network security, backend development.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05070d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
