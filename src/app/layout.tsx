import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fira_Code } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/lib/portfolio-data";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const monoFont = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://phamthanhtrivn.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pham Thanh Tri — Backend & Full-Stack Developer",
    template: "%s | Pham Thanh Tri",
  },
  description:
    "Portfolio of Pham Thanh Tri, a Backend & Full-Stack Software Engineer in Ho Chi Minh City building microservices, realtime systems, and RAG AI platforms with Java, Spring Boot, NestJS, Next.js, PostgreSQL, Redis, Kafka, Docker, and AWS.",
  keywords: [
    "Pham Thanh Tri",
    "phamthanhtrivn",
    "Backend Developer",
    "Full-Stack Developer",
    "Software Engineer Vietnam",
    "Java",
    "Spring Boot",
    "NestJS",
    "Next.js",
    "React",
    "TypeScript",
    "Microservices",
    "PostgreSQL",
    "Redis",
    "Kafka",
    "RAG AI",
    "Docker",
    "AWS",
    "WorkspaceHub",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  publisher: profile.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Pham Thanh Tri — Backend & Full-Stack Developer",
    description:
      "Backend & Full-Stack portfolio featuring WorkspaceHub, Alpha Cinema, and HotelLink — microservices, realtime systems, payments, RAG AI, Docker, and CI/CD.",
    url: siteUrl,
    siteName: "Pham Thanh Tri Portfolio",
    images: [
      {
        url: "/avatar.jpg",
        width: 819,
        height: 1024,
        alt: "Pham Thanh Tri portrait",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pham Thanh Tri — Backend & Full-Stack Developer",
    description:
      "Backend & Full-Stack portfolio featuring Java, Spring Boot, NestJS, Next.js, microservices, realtime systems, and RAG AI.",
    images: ["/avatar.jpg"],
  },
  icons: {
    icon: "/avatar.jpg",
    shortcut: "/avatar.jpg",
    apple: "/avatar.jpg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: "phamthanhtrivn",
  url: siteUrl,
  image: `${siteUrl}/avatar.jpg`,
  jobTitle: profile.role,
  description: profile.headline,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Thu Duc, Ho Chi Minh City",
    addressCountry: "VN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Industrial University of Ho Chi Minh City",
  },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "Java",
    "Spring Boot",
    "NestJS",
    "Next.js",
    "React",
    "TypeScript",
    "Microservices",
    "PostgreSQL",
    "Redis",
    "Apache Kafka",
    "RAG AI",
    "Docker",
    "AWS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${monoFont.variable} scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
