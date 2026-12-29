export type Tool = { href: string; title: string; tag: "Builder" | "Code" | "Utility"; viz: string; desc: string };

export const tools: Tool[] = [
  { href: "/embed-builder", title: "Embed Builder", tag: "Builder", viz: "embed", desc: "Build Discord embeds visually and get ready-to-use BDFD code." },
  { href: "/send-embed-builder", title: "Send Embed Builder", tag: "Builder", viz: "send", desc: "Build $sendEmbedMessage embeds with a live preview." },
  { href: "/container-builder", title: "CompV2 Builder", tag: "Builder", viz: "comp", desc: "Build Discord Component V2 layouts and generate the BDFD code." },
  { href: "/canvas-builder", title: "Canvas Builder", tag: "Builder", viz: "canvas", desc: "Design canvas pictures like rank cards and copy the code." },
  { href: "/highlighter", title: "Code Highlighter", tag: "Code", viz: "hl", desc: "Create custom syntax highlight schemes for your BDFD snippets." },
  { href: "/indenter", title: "Code Indenter", tag: "Code", viz: "ind", desc: "Indent and clean up your BDFD scripts so they are easy to read." },
  { href: "/escaper", title: "Character Escaper", tag: "Code", viz: "esc", desc: "Escape or unescape special characters like $ \\ ; ] in BDFD code." },
  { href: "/permission-calculator", title: "Permission Calculator", tag: "Utility", viz: "perm", desc: "Work out permission values for bot invite links and BDFD." },
  { href: "https://app.bdtools.xyz/bot-guild-list", title: "Bot Guild List", tag: "Utility", viz: "guild", desc: "See every server your bot is in, with member counts and invites." },
];

export const game = { href: "https://bdfillion.bdtools.xyz", title: "BDFillion", desc: "Name a BDFD function that fits the question. The rarer your answer, the deeper your bot falls." };

export const guides = [
  { slug: "compv2", title: "Components V2", pages: 14, desc: "Containers, sections, buttons and select menus." },
  { slug: "http", title: "HTTP", pages: 10, desc: "Call APIs, handle responses and manage headers." },
  { slug: "textsplit", title: "Text Splitting", pages: 7, desc: "Split, read and modify text, and use it with variables." },
  { slug: "json", title: "JSON", pages: 19, desc: "Parse, read and write JSON, arrays and variables." },
];

export const docs = [
  ["node-status", "Node Status"],
  ["guild-list", "Guild List"],
  ["bdscript", "BDScript"],
  ["ticket-transcript", "Ticket Transcript"],
  ["tools", "Tools"],
  ["others", "Others"],
] as const;

export const people = [
  { name: "Zubariel", url: "https://linktree.zubs.me/", note: "Lead developer at Zerogrove. Maintains BDTools and its services." },
  { name: "Catearo", url: "", note: "BDFD example code for the /submit-server and /ticket-transcript endpoints." },
  { name: "Luka", url: "https://discordapp.com/users/385878366600822788", note: "Tested early tools: Escaper, Indenter and Highlighter." },
  { name: "cenzo", url: "https://discordapp.com/users/830747048386494490", note: "Provided the bdtools.xyz domain." },
  { name: "skraba", url: "https://discordapp.com/users/1081869405245407262", note: "Tested the CompV2 Builder during development." },
  { name: "Speshy", url: "https://discordapp.com/users/600824086943367168", note: "Reviewed the HTTP, Components V2 and JSON guides." },
  { name: "Kitten", url: "https://discordapp.com/users/1329378849531629592", note: "Reviewed the Text Splitting guide." },
];
