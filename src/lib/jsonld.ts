import {
  canonicalSiteUrl,
  company,
  openingHours,
  publicPhone,
  services,
} from "@/lib/site";

export function accountingJsonLd(): Record<string, unknown> {
  const url = canonicalSiteUrl();
  const phone = publicPhone();
  return {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${url}/#business`,
    name: "Halili & Co Accountancy",
    legalName: company.legalName,
    url,
    image: `${url}/opengraph-image`,
    email: company.email,
    ...(phone ? { telephone: phone } : {}),
    description:
      "Bookkeeping, VAT returns, Making Tax Digital, payroll and CIS, Self Assessment and year-end accounts for small businesses in Bedford and across the UK.",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      addressLocality: company.locality,
      postalCode: company.postcode,
      addressCountry: "GB",
    },
    openingHoursSpecification: openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days.map((day) => `https://schema.org/${day}`),
      opens: slot.opens,
      closes: slot.closes,
    })),
    areaServed: [
      { "@type": "City", name: "Bedford" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    founder: {
      "@type": "Person",
      name: "Marsela Halili",
      jobTitle: "Founder & Director",
    },
    knowsAbout: services.map((service) => service.title),
  };
}
