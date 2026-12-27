import type { Metadata } from "next";
import Navbar from "@/modules/components/common/navbar";
import PageIntro from "@/modules/components/common/page-intro";
import SiteFooter from "@/modules/components/common/site-footer";
import ServiceExplorer from "@/modules/layouts/cloud/service-explorer";
import { cloudServiceCategories } from "@/data/cloud-services";

export const metadata: Metadata = {
  title: "AWS vs GCP vs Azure - Cloud Services Explained",
  description:
    "A plain-English reference mapping cloud services across AWS, GCP, and Azure - compute, storage, databases, caching, and more - organized by what each category of service actually does, not by vendor marketing names.",
  keywords: [
    "aws vs gcp vs azure",
    "cloud services comparison",
    "aws service equivalent in gcp",
    "aws service equivalent in azure",
    "s3 vs cloud storage vs blob storage",
    "ec2 vs compute engine vs virtual machines",
    "lambda vs cloud functions vs azure functions",
    "dynamodb vs firestore vs cosmos db",
    "cloud provider comparison for backend engineers",
    "what cloud service should I use",
    "cloud computing basics explained",
    "managed database services compared",
  ],
  alternates: { canonical: "/cloud" },
  authors: [{ name: "Sparsh Sharma" }],
  creator: "Sparsh Sharma",
  publisher: "Backend Engineer",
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
  openGraph: {
    type: "website",
    title: "AWS vs GCP vs Azure - Cloud Services Explained",
    description:
      "A plain-English reference mapping cloud services across AWS, GCP, and Azure, organized by what each category of service actually does.",
    url: "/cloud",
    siteName: "Backend Engineer",
  },
  twitter: {
    card: "summary_large_image",
    title: "AWS vs GCP vs Azure - Cloud Services Explained",
    description:
      "A plain-English reference mapping cloud services across AWS, GCP, and Azure.",
  },
};

const cloudSchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Cloud Services, Compared",
  url: "https://www.backendengineer.in/cloud",
  hasDefinedTerm: cloudServiceCategories.map((cat) => ({
    "@type": "DefinedTerm",
    name: cat.category,
    description: cat.whatItMeans,
    url: `https://www.backendengineer.in/cloud#${cat.slug}`,
  })),
};

export default function CloudPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cloudSchema) }}
      />
      <Navbar />
      <section className="px-5 pb-16 pt-36 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <PageIntro title="Same thing," accent="three names.">
            AWS, GCP and Azure each name the same idea differently. Find what you need, then see what each cloud calls it.
          </PageIntro>
          <ServiceExplorer categories={cloudServiceCategories} />
        </div>
      </section>
      <SiteFooter note="Free to read, no sign-up." />
    </main>
  );
}
