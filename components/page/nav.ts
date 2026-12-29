export const toolOrder = [
  "embed-builder",
  "send-embed-builder",
  "container-builder",
  "canvas-builder",
  "highlighter",
  "indenter",
  "escaper",
  "permission-calculator",
  "bot-guild-list",
];

export const docsOrder = ["node-status", "guild-list", "bdscript", "ticket-transcript", "tools", "others"];

export const pageNames: Record<string, string> = {
  "embed-builder": "Embed Builder",
  "send-embed-builder": "Send Embed",
  "container-builder": "CompV2 Builder",
  highlighter: "Highlighter",
  indenter: "Indenter",
  escaper: "Escaper",
  "permission-calculator": "Permissions",
  "bot-guild-list": "Guild List",
  "canvas-builder": "Canvas Builder",
  "node-status": "Node Status",
  "guild-list": "Guild List",
  bdscript: "BDScript",
  "ticket-transcript": "Transcripts",
  tools: "Tools",
  others: "Others",
};

export type PageKind = "tool" | "docs-index" | "docs" | "legal" | "contact" | "notfound";

export function bodyClasses(kind: PageKind, slug: string): string[] {
  if (kind === "tool") return ["bdt-tool", "bdt-p-" + slug];
  if (kind === "docs-index") return ["bdt-docs-index"];
  if (kind === "docs") return ["bdt-docs-page"];
  if (kind === "legal") return ["bdt-legal", "bdt-split"];
  if (kind === "contact") return ["bdt-contact", "bdt-split"];
  return ["bdt-notfound"];
}
