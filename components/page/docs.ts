export function docsConfigScript(config: Record<string, unknown>) {
  return Object.entries(config)
    .map(([key, value]) => `window.${key} = ${JSON.stringify(value)};`)
    .join("\n");
}
