// Add a public asset path for each service when its approved image is available.
const serviceImages: Record<string, string | undefined> = {
  "immigration-services": undefined,
  "visa-services": undefined,
  "passport-services": undefined,
  "corporate-services": undefined,
  "naturalization-services": undefined,
  "notary-public-justice-of-the-peace": undefined,
  "administrative-assistance-package": undefined,
  consultation: undefined,
};

export function ServiceCardImage({ slug }: { slug: string }) {
  const image = serviceImages[slug];
  if (!image) return null;
  return <span className="service-card-image" style={{ backgroundImage: `url("${image}")` }} aria-hidden="true" />;
}
