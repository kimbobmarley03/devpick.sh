import type { Metadata } from "next";
import { TimestampTool } from "./timestamp-tool";

const faq = [
  {
    question: "What is the difference between Unix time and epoch time?",
    answer:
      "None. Epoch is the starting point, January 1, 1970. A Unix timestamp is the number of seconds since then.",
  },
  {
    question: "How do I tell seconds from milliseconds?",
    answer:
      "Count the digits. A timestamp in seconds is 10 digits through the year 2286. A timestamp in milliseconds is 13 digits. This converter handles both.",
  },
  {
    question: "Why does my timestamp show a date in 1970?",
    answer:
      "Usually a seconds and milliseconds mixup. A 10-digit timestamp read as milliseconds lands near January 1970. Paste it here and check the digit count.",
  },
  {
    question: "What happens in 2038?",
    answer:
      "On January 19, 2038, 32-bit signed Unix time runs out at 2,147,483,647. Systems still using 32-bit timestamps will wrap to 1901. Modern 64-bit systems are not affected, and this converter uses 64-bit dates.",
  },
  {
    question: "Does this converter send my timestamps to a server?",
    answer:
      "No. Everything runs in your browser. Nothing you paste leaves your device.",
  },
];

const howToSteps = [
  "Paste the timestamp into the Unix to Date box. Seconds and milliseconds both work.",
  "Read the ISO, local, UTC, and relative results.",
  "Copy the result. To go the other way, paste a date into the Date to Unix box.",
];

export const metadata: Metadata = {
  title: "Unix Timestamp & Epoch Converter",
  description:
    "Convert Unix/epoch timestamps to human-readable dates and back. Epoch converter with live current time display. Free, instant, no sign-up.",
  openGraph: {
    title: "Unix Timestamp & Epoch Converter | devpick.sh",
    description: "Convert Unix/epoch timestamps to dates. Live epoch time converter.",
    url: "https://devpick.sh/unix-timestamp-converter",
  },
  alternates: { canonical: "https://devpick.sh/unix-timestamp-converter" },
};

export default function TimestampPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Unix Timestamp Converter",
        description: "Convert Unix timestamps to human-readable dates",
        url: "https://devpick.sh/unix-timestamp-converter",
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
        name: "How to convert a Unix timestamp to a date",
        description:
          "Convert a Unix timestamp to a human-readable date in your browser.",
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
      <TimestampTool faq={faq} howToSteps={howToSteps} />
    </>
  );
}
