import { getPortfolioData, parseSocials } from "@/lib/portfolio";
import { MagazineViewport } from "@/components/magazine/MagazineViewport";
import {
  CoverSection,
  ProfileSection,
  ResearchSection,
  PublicationsSection,
  GalleryContactSection,
} from "@/components/content/Sections";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getPortfolioData();
  const p = data.profile;

  const spreads = [
    { id: "cover", label: "Cover", node: <CoverSection data={data} /> },
    { id: "profile", label: "Profile & Education", node: <ProfileSection data={data} /> },
    { id: "research", label: "Research", node: <ResearchSection data={data} /> },
    { id: "publications", label: "Publications", node: <PublicationsSection data={data} /> },
    { id: "gallery", label: "Gallery & Contact", node: <GalleryContactSection data={data} /> },
  ];

  // JSON-LD Person structured data for search engines.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p?.name,
    jobTitle: p?.title,
    email: p?.email,
    address: { "@type": "PostalAddress", addressLocality: p?.location },
    url: p?.website,
    sameAs: parseSocials(p).map((s) => s.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MagazineViewport spreads={spreads} />
    </>
  );
}
