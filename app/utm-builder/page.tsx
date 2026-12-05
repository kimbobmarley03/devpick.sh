import type { Metadata } from "next";
import { UtmBuilderTool } from "./utm-builder-tool";

const faq = [
  {
    question: "What is the difference between utm_source and utm_medium?",
    answer:
      "utm_source tells you where the click came from, like google, linkedin, or newsletter. utm_medium tells you the channel type, like cpc, email, social, or referral.",
  },
  {
    question: "Can I use UTM links in QR codes?",
    answer:
      "Yes. Add the UTM tags first, then turn the final URL into a QR code. That lets you measure scans from flyers, events, packaging, or in-store promos inside GA4.",
  },
  {
    question: "Should I use UTM parameters on internal links?",
    answer:
      "No. UTM tags are for external campaign links. Putting them on internal site links can overwrite the original session source and make attribution messier.",
  },
  {
    question: "Do I need every UTM field?",
    answer:
      "No. In practice, source, medium, and campaign are the core fields. Term and content are optional, but useful when you want to compare keywords, creatives, or button variations.",
  },
  {
    question: "Where do I see UTM results in GA4?",
    answer:
      "Reports, Acquisition, Traffic acquisition. Filter by session source/medium or session campaign to compare tagged links.",
  },
];

const howToSteps = [
  "Enter the destination URL.",
  "Fill in source, medium, and campaign. Term and content are optional.",
  "Copy the generated URL, or share the build link to send the exact build to a teammate.",
];

export const metadata: Metadata = {
  title: "Free UTM Builder & Campaign URL Generator for GA4",
  description:
    "Build UTM tracking links in seconds — free UTM builder with shareable links, presets, bulk mode, and GA4 naming checks.",
  openGraph: {
    title: "UTM Builder & Campaign URL Generator (Free) | devpick.sh",
    description:
      "Build UTM links for email, social, and ads with live preview, shareable links, presets, and bulk mode. Works with GA4 and any analytics tool.",
    url: "https://devpick.sh/utm-builder",
  },
  alternates: { canonical: "https://devpick.sh/utm-builder" },
};

export default function UtmBuilderPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "UTM Builder",
        description: "Build UTM parameter tracking URLs for marketing campaigns",
        url: "https://devpick.sh/utm-builder",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "HowTo",
        name: "How to build a UTM link",
        description: "Build a UTM-tagged campaign URL in your browser.",
        step: howToSteps.map((text, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          text,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <UtmBuilderTool faq={faq} howToSteps={howToSteps} />
    </>
  );
}
