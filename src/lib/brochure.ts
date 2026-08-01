/**
 * Official Developer PDF Brochure Link Handler
 * Only opens 100% scraped EstateNest developer PDF files.
 */

export function hasOfficialBrochure(property: any): boolean {
  if (!property) return false;
  const directPdf = property.brochurePdfUrl || property["Brochure PDF URL"];
  return Boolean(directPdf && typeof directPdf === "string" && directPdf.trim().startsWith("http"));
}

export function downloadPropertyBrochure(property: any) {
  if (!property) return;

  const directPdf = property.brochurePdfUrl || property["Brochure PDF URL"];
  if (directPdf && typeof directPdf === "string" && directPdf.trim().startsWith("http")) {
    window.open(directPdf.trim(), "_blank");
  }
}
