export const dynamic = "force-static";

export async function generateMetadata({ params }) {
  const { slug } = params;

  const { DOCUMENTATION } = await import("../../../lib/docs-content");

  const doc = DOCUMENTATION.find((d) => d.Slug === slug);

  if (!doc) {
    return {
      title: "Documentation | Lumionix",
      description:
        "Browse our official documentation to get help and learn more about Lumionix products.",
      robots: "noindex, follow",
    };
  }

  return {
    title: `${doc.Title} | Lumionix Docs`,
    description:
      doc.Content.slice(0, 160).replace(/\n/g, " ") ||
      "Learn more about Lumionix.",
    robots: "index, follow",
  };
}

export default function DocSlugLayout({ children }) {
  return <>{children}</>;
}
