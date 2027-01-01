import type { Metadata } from "next";
import { FAQ } from "@/components/video-quote-landing/content";
import { VideoQuoteLandingPage } from "@/components/video-quote-landing/video-quote-landing-page";
import { CONTACT } from "@/components/video-quote-landing/contact";
import { DEPARTMENTS, REGION_LABELS } from "@/lib/service-area";
import { absoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/site";

const PATH = "/devis-videosurveillance";
const title = "Installation vidéosurveillance Paris et Normandie | Ovedex";
const description =
  "Installation de caméras de surveillance en Île-de-France, Normandie et partout en France, dès 100 € HT. Certifiés Hikvision, Genetec, Axis. Devis 24 h après audit.";

/**
 * Page des campagnes Google Ads, également ouverte au référencement naturel :
 * elle vise « installation », « devis » et « prix », tandis que
 * `/services-solution/videosurveillance` présente le service.
 */
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  alternates: { canonical: PATH },
  openGraph: { title, description, type: "website", url: PATH, locale: "fr_FR", siteName: "Ovedex", images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Installation de vidéosurveillance",
      serviceType: "Installation et maintenance de caméras de surveillance",
      description,
      url: absoluteUrl(PATH),
      provider: { "@type": "Organization", name: "Ovedex", url: absoluteUrl("/"), telephone: CONTACT.phoneTel, email: CONTACT.email },
      areaServed: [
        { "@type": "Country", name: "France" },
        ...Object.values(REGION_LABELS).map((name) => ({ "@type": "AdministrativeArea", name })),
        ...DEPARTMENTS.map((d) => ({ "@type": "AdministrativeArea", name: d.name })),
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function DevisVideosurveillancePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <VideoQuoteLandingPage />
    </>
  );
}
