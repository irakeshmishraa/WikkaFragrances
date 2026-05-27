import { generateOrganizationSchema, generateLocalBusinessSchema } from "@/lib/seo";

export default function SEOSchema() {
  const orgSchema = generateOrganizationSchema();
  const localSchema = generateLocalBusinessSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
      />
    </>
  );
}
