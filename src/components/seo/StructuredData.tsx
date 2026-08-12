import { company } from "@/data/company";
import { siteUrl } from "@/lib/site";

export function StructuredData() {
  // Only verifiable fields are included — telephone/address/CNPJ are added
  // automatically once filled in on src/data/company.ts. The `address` block
  // reflects the CNPJ's registered city (Cianorte), which differs from the
  // operating area — that's conveyed separately via `areaServed` (Maringá e
  // região), so the two are never blended into one inconsistent city.
  const localBusiness: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: company.name,
    description: "Projetos de energia solar residencial, empresarial e rural em Maringá e região.",
    url: siteUrl,
    areaServed: company.region,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.legalAddress.street,
      addressLocality: company.legalAddress.city,
      addressRegion: company.legalAddress.state,
      postalCode: company.legalAddress.postalCode,
      addressCountry: "BR",
    },
  };

  if (company.phone) localBusiness.telephone = company.phone;
  if (company.email) localBusiness.email = company.email;

  const services = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Instalação de sistemas de energia solar fotovoltaica",
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: company.region,
    audience: ["Residencial", "Empresarial", "Rural"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(services) }}
      />
    </>
  );
}
