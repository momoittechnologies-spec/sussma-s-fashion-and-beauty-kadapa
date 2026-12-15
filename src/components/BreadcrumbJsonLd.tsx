import { SITE_URL } from "@/data/business";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const normalizedPath =
        item.path === "/"
          ? ""
          : item.path.startsWith("/")
            ? item.path
            : `/${item.path}`;

      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${SITE_URL}${normalizedPath}`,
      };
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
