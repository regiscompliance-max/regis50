export const ORG = {
  name: "Regis Compliance",
  legalName: "Hoxton Electric Ltd",
  alternateName: ["Regis Compliance", "Hoxton Electric Ltd"],
  url: "https://www.regiscompliance.com",
  email: "enquiries@regiscompliance.com",
  telephone: "+447599361247",
  address: {
    "@type": "PostalAddress",
    streetAddress: "71-75 Shelton Street",
    addressLocality: "Covent Garden",
    addressRegion: "London",
    postalCode: "WC2H 9JQ",
    addressCountry: "GB"
  }
};

export const SERVICE_AREAS = [
  "London (within ~7 miles of W1C)",
  "Essex (within ~5 miles of Chigwell)",
  "Bedfordshire (within ~5 miles of Bedford town centre)"
];

export function siteWideSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: ORG.name,
      legalName: ORG.legalName,
      alternateName: ORG.alternateName,
      url: ORG.url,
      email: ORG.email,
      telephone: ORG.telephone,
      address: ORG.address
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: ORG.name,
      legalName: ORG.legalName,
      alternateName: ORG.alternateName,
      url: ORG.url,
      email: ORG.email,
      telephone: ORG.telephone,
      address: ORG.address,
      areaServed: SERVICE_AREAS
    }
  ];
}
