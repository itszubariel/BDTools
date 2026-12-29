import { docsOrder, pageNames, toolOrder, type PageKind } from "./nav";

export default function NextPage({ kind, slug }: { kind: PageKind; slug: string }) {
  const isDocs = kind === "docs" || kind === "docs-index";
  const order = kind === "tool" ? toolOrder : isDocs ? docsOrder : null;
  if (!order) return null;
  const next = order[(order.indexOf(slug) + 1) % order.length];
  return (
    <a className="bdt-next" href={(isDocs ? "/docs/" : "/") + next}>
      <span>
        <small>{isDocs ? "// next in the docs" : "// next tool"}</small>
        <b>{pageNames[next] + "."}</b>
      </span>
      <i>→</i>
    </a>
  );
}
