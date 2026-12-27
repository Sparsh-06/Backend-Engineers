import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import Script from "next/script";
import AnalyticsBeacon from "@/modules/components/common/analytics-beacon";
import "./globals.css";

// Variable font, so every weight is covered. Italic is loaded as its own style
// because the accent words in headings use it; without it browsers fake a slant.
const urbanist = Urbanist({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-urbanist",
});

interface LayoutProps {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.backendengineer.in"),
  title: {
    default: "Backend Engineer - Backend Engineering, Made Clear",
    template: "%s | Backend Engineer",
  },
  description:
    "Master complex backend engineering, cloud architecture, and distributed systems with clear, visual breakdowns and step-by-step technical guides.",
  keywords: [
    // Backend Fundamentals
    "Backend Engineer",
    "What Is A Backend Engineer",
    "Backend Engineering Basics",
    "Backend Engineering For Beginners",
    "Client-Server Model",
    "How Does A Server Work",
    "What Happens When You Type A URL",

    // Core Engineering & Architecture
    "Backend Engineering",
    "Backend Development",
    "Software Architecture",
    "System Design",
    "Distributed Systems",
    "Microservices Architecture",
    "Monolith to Microservices",
    "Cloud Architecture",
    "System Design Interview",
    "System Design Cheatsheet",
    
    // API & Protocols
    "API Design",
    "REST API",
    "GraphQL vs REST",
    "gRPC Architecture",
    "WebSockets",
    "Server-Sent Events",
    "HTTP2 vs HTTP3",
    "API Gateway",
    "Reverse Proxy",
    
    // Scaling & Infrastructure
    "High Availability",
    "Horizontal Scaling",
    "Load Balancing Algorithms",
    "Rate Limiting",
    "Circuit Breaker Pattern",
    "Consistent Hashing",
    "Distributed Caching",
    "Redis Caching Strategies",
    "Message Queues",
    "Apache Kafka",
    "RabbitMQ",
    "Event-Driven Architecture",
    
    // Databases & Storage
    "Database Sharding",
    "Database Replication",
    "SQL vs NoSQL",
    "PostgreSQL Indexing",
    "B-Tree Indexes",
    "ACID vs BASE",
    "Database Connection Pooling",
    "Redis Data Structures",
    
    // Runtimes & Cloud
    "Node.js Event Loop",
    "Node.js Architecture",
    "Golang Concurrency",
    "Goroutines",
    "FastAPI Backend",
    "Docker Containers",
    "Kubernetes Basics",
    "AWS Infrastructure",
    "Serverless Architecture",
    "Distributed Tracing",
  ],
  icons: {
    icon: "/favicon.png?v=2",
  },
  manifest: "/manifest.webmanifest",
  authors: [{ name: "Backend Engineer", url: "https://www.backendengineer.in" }],
  creator: "Sparsh Sharma",
  publisher: "Sparsh Sharma",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "google-adsense-account": "ca-pub-7986220745022584",
  },
  openGraph: {
    type: "website",
    siteName: "Backend Engineer",
    title: "Backend Engineer - Backend Engineering, Made Clear",
    description: "Visual guides, system maps, and field notes for backend engineers.",
    url: "https://www.backendengineer.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "Backend Engineer - Backend Engineering, Made Clear",
    description: "Visual guides, system maps, and field notes for backend engineers.",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Backend Engineer",
  url: "https://www.backendengineer.in",
  logo: "https://www.backendengineer.in/favicon.png",
  email: "contact@backendengineer.in",
  founder: {
    "@type": "Person",
    name: "Sparsh Sharma",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@backendengineer.in",
    contactType: "customer support",
  },
  sameAs: [],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Backend Engineer",
  alternateName: ["BackendEngineer.in", "Backend Engineering"],
  url: "https://www.backendengineer.in",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.backendengineer.in/topics?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${urbanist.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
        <AnalyticsBeacon />

        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-4PE3VQL597"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-4PE3VQL597');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xyqmv2ecgf");
          `}
        </Script>

        {/* Google AdSense */}
        <Script
          async
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7986220745022584"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}