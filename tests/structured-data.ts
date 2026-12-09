/** The structured data block of the given schema.org type rendered in the document. */
export function structuredData(type: string): Record<string, unknown> | undefined {
  return Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
    .map((script) => JSON.parse(script.textContent ?? "") as Record<string, unknown>)
    .find((data) => data["@type"] === type);
}

/** `[name, address]` of each step of the rendered breadcrumb trail. */
export function breadcrumbTrail(): [string, string][] {
  const data = structuredData("BreadcrumbList") as
    { itemListElement: { name: string; item: string }[] } | undefined;
  return (data?.itemListElement ?? []).map((step) => [step.name, step.item]);
}
