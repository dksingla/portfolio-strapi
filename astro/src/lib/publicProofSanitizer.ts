const replacements: Array<[RegExp, string]> = [
  [/Quantfy/gi, "AI financial analytics startup"],
  [/DocuGen\s*\/\s*CloudConcept/gi, "Document automation product company"],
  [/DocuGen/gi, "Document automation product"],
  [/CloudConcept/gi, "Product company"],
  [/monday\.com/gi, "workflow marketplace"],
  [/Don[\u2011\u2010\u2013-]?Key Finance/gi, "Web3 investment platform"],
  [/SiteOre/gi, "SaaS web-builder platform"],
  [/TemplateToaster/gi, "desktop website-building product"],
  [/PFScores/gi, "financial scoring SaaS"],
  [/Sanal Drone/gi, "AI video automation platform"],
  [/Flirt/gi, "AI mobile product"],
  [/DefiniteSEO Analyzer/gi, "SEO analysis engine"],
  [/DefiniteSEO/gi, "SEO analysis engine"],
];

export function sanitizePublicProofText(value: string): string {
  return replacements.reduce(
    (current, [pattern, replacement]) => current.replace(pattern, replacement),
    value,
  );
}
