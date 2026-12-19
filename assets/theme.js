(function () {
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const path = location.pathname;
  const guide = /^\/(compv2|http|textsplit|json)(\/|-guide\/|$)/.exec(
    path,
  )?.[1];
  const home = guide ? "https://bdtools.xyz" : "";

  let wasLight = root.classList.contains("light");
  new MutationObserver(() => {
    const light = root.classList.contains("light");
    if (light === wasLight) return;
    wasLight = light;
    localStorage.setItem("theme", light ? "light" : "dark");
    localStorage.setItem("darkMode", light ? "disabled" : "enabled");
    if (still) draw(0);
  }).observe(root, { attributeFilter: ["class"] });

  const canvas = el("canvas", { id: "bdt-field" });
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  const mouse = { x: -999, y: -999 };
  const splashes = [];
  const motes = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    v: 0.15 + Math.random() * 0.4,
  }));
  let W, H;
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = canvas.clientHeight;
    canvas.width = W * d;
    canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    if (still) draw(0);
  }
  function draw(t) {
    const light = root.classList.contains("light");
    const GAP = 28;
    ctx.clearRect(0, 0, W, H);
    const shift = -(scrollY * 0.25) % GAP;
    for (let y = shift; y < H + GAP; y += GAP)
      for (let x = (W % GAP) / 2; x < W; x += GAP) {
        const near = Math.max(
          0,
          1 - Math.hypot(x - mouse.x, y - mouse.y) / 150,
        );
        let wave = 0;
        for (const s of splashes) {
          const edge = Math.abs(Math.hypot(x - s.x, y - s.y) - (t - s.t) * 900);
          if (edge < 60)
            wave = Math.max(
              wave,
              (1 - edge / 60) * Math.max(0, 1 - (t - s.t) / 1.6),
            );
        }
        const k = Math.max(near * 0.8, wave);
        const r = 1 + k * 1.6;
        ctx.fillStyle = `rgba(88,101,242,${(light ? 0.18 : 0.11) + k * 0.7})`;
        ctx.fillRect(x - r / 2, y - r / 2, r, r);
      }
    [0.06, 0.94].forEach((p, i) => {
      const x = Math.round(W * p) + 0.5;
      ctx.fillStyle = light ? "rgba(15,17,23,.06)" : "rgba(255,255,255,.05)";
      ctx.fillRect(x, 0, 1, H);
      if (still) return;
      const head = (((t + i * 3) % 7) / 7) * (H + 400) - 200;
      const g = ctx.createLinearGradient(0, head - 190, 0, head);
      g.addColorStop(0, "rgba(88,101,242,0)");
      g.addColorStop(
        1,
        light ? "rgba(88,101,242,.9)" : "rgba(200,205,255,.85)",
      );
      ctx.fillStyle = g;
      ctx.fillRect(x - 0.5, head - 190, 1.5, 190);
    });
    for (const m of motes) {
      const y = (((m.y - t * m.v * 0.03) % 1) + 1) % 1;
      ctx.fillStyle = `rgba(129,140,248,${Math.sin(y * Math.PI) * 0.5})`;
      ctx.fillRect(m.x * W, y * H, 2, 2);
    }
    while (splashes.length && t - splashes[0].t > 1.6) splashes.shift();
  }
  size();
  addEventListener("resize", size);
  addEventListener(
    "pointermove",
    (e) => ((mouse.x = e.clientX), (mouse.y = e.clientY)),
    { passive: true },
  );
  if (!still)
    (function frame(ms) {
      draw(ms / 1000);
      requestAnimationFrame(frame);
    })(performance.now());

  const body = document.body;
  const parts = path
    .replace(/\.html$/, "")
    .split("/")
    .filter((p) => p && p !== "index");
  const slug = (parts.pop() || "").replace(
    /^permission-calc$/,
    "permission-calculator",
  );
  const tools = [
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
  const docs = [
    "node-status",
    "guild-list",
    "bdscript",
    "ticket-transcript",
    "tools",
    "others",
  ];
  const isDocs = path.startsWith("/docs");
  const isTool = !isDocs && tools.includes(slug);
  const isLegal = slug === "tos" || slug === "privacy";
  if (isTool) body.classList.add("bdt-tool", "bdt-p-" + slug);
  if (isDocs)
    body.classList.add(slug === "docs" ? "bdt-docs-index" : "bdt-docs-page");
  if (isLegal) body.classList.add("bdt-legal", "bdt-split");
  if (slug === "contact") body.classList.add("bdt-contact", "bdt-split");

  const isGuideIndex = guide && !!document.querySelector(".category-card");
  if (guide)
    body.classList.add(isGuideIndex ? "bdt-guide-index" : "bdt-guide-page");

  const title =
    document.querySelector("h1") || document.querySelector(".doc-content h2");
  [...(title?.children || [])].forEach(
    (c) => c.textContent.trim() === "." && c.remove(),
  );
  if (isTool && title && !title.closest(".lowerNav"))
    title.closest("body > div")?.classList.add("lowerNav");
  if (title) {
    title.classList.add("bdt-title");
    let i = 0;
    const text = [...title.childNodes].find(
      (n) => n.nodeType === 3 && n.textContent.trim(),
    );
    if (text) {
      const words = text.textContent
        .trim()
        .split(/\s+/)
        .map((word) => {
          const w = el("span", { className: "bdt-word" });
          for (const ch of word) {
            const c = el("span", { className: "bdt-ch", textContent: ch });
            c.style.setProperty("--i", i++);
            w.append(c);
          }
          return w;
        });
      const dot = el("span", { className: "bdt-dot" });
      dot.setAttribute("aria-hidden", "true");
      dot.onclick = () => {
        const r = dot.getBoundingClientRect();
        splashes.push({ x: r.x, y: r.y, t: performance.now() / 1000 });
      };
      words.at(-1).append(dot);
      if (words.length > 1 || isDocs) words.at(-1).classList.add("bdt-last");
      title.setAttribute(
        "aria-label",
        title.textContent.trim().replace(/\s+/g, " "),
      );
      text.replaceWith(...words.flatMap((w) => [w, " "]));
    }
    const header = title.closest(".lowerNav");
    if (header) {
      header.querySelectorAll("svg").forEach((svg) => {
        const box = svg.parentElement;
        if (!box.textContent.trim()) box.classList.add("bdt-hide");
      });
      if (isTool) {
        const n = String(tools.indexOf(slug) + 1).padStart(2, "0");
        if (!title.previousElementSibling)
          title.before(
            el("p", {
              className: "bdt-label",
              textContent: `// tool ${n} of 0${tools.length}`,
            }),
          );
        header.firstElementChild.append(
          el("span", {
            className: "bdt-index",
            textContent: n,
            ariaHidden: "true",
          }),
        );
      }
    }
  }

  const strips = {
    "embed-builder":
      "$title $description $color $footer $author $thumbnail $image $addField $addButton $addTimestamp",
    "send-embed-builder":
      "$sendEmbedMessage $title $description $color $footer $author $thumbnail $image",
    "container-builder":
      "$addContainer $addSection $addTextDisplay $addSeparator $addThumbnail $addMediaGallery $addActionRow",
    highlighter:
      "$if $elseif $else $endif $loop $endloop $nomention $try $catch $error",
    indenter:
      "$if $elseif $else $endif $for $endfor $loop $endloop $try $catch $endtry",
    escaper: "%{DOL} \; \\] \\\\ $c[] $var $getVar $sendMessage $eval",
    "permission-calculator":
      "$botInvite $hasPerms $onlyPerms $onlyBotPerms $checkUserPerms $modifyChannelPerms",
    "bot-guild-list":
      "$guildID $serverName $membersCount $serverIcon $botOwnerID $getServerInvite",
    "canvas-builder":
      "$canvasCreate $canvasRect $canvasCircle $canvasText $canvasImage $canvasAvatar $canvasProgressBar $canvasAttach",
    api: "$httpGet $httpPost $httpAddHeader $httpResult $httpStatus $jsonParse $json $textSplit",
  };
  const header =
    title?.closest(".lowerNav") || (isDocs && title?.closest("section"));
  const own = [
    ...new Set(
      [...document.querySelectorAll(".func-name")].map((n) =>
        n.textContent.trim(),
      ),
    ),
  ];
  if (own.length) strips.guide = own.join(" ");
  const guideHero = isGuideIndex && title?.closest("section");
  if ((header && (isTool || isDocs)) || guideHero) {
    const ticker = el("div", { className: "bdt-ticker" });
    ticker.setAttribute("aria-hidden", "true");
    const row = el("div");
    const items = (
      strips[guide ? "guide" : isTool ? slug : "api"] || strips.api
    ).split(" ");
    const long = [...items, ...items, ...(items.length < 9 ? items : [])];
    [...long, ...long].forEach((f) =>
      row.append(el("span", { textContent: f })),
    );
    ticker.append(row);
    if (guideHero) title.parentElement.after(ticker);
    else header.after(ticker);
  }

  const doc = guide && document.querySelector(".doc-content");
  if (doc) {
    const toc = el("div", { className: "bdt-toc" });
    doc.querySelectorAll("h3").forEach((h) => {
      const a = el("a", { href: "#", textContent: h.textContent.trim() });
      a.onclick = (e) => {
        e.preventDefault();
        h.scrollIntoView({
          behavior: still ? "auto" : "smooth",
          block: "center",
        });
      };
      toc.append(a);
    });
    doc.parentElement.append(toc);
  }

  if (slug === "docs") {
    const inside = {
      "node-status":
        "/node-status /summary /nodes /node/:id /high-performance /offline /history /images/:id.png",
      "guild-list": "/submit-server /get-servers",
      bdscript: "/bdscript-checker /function-check",
      "ticket-transcript": "/ticket-transcript /t/{hash}",
      tools:
        "/character-escape /character-unescape /permissions/calculate /permissions/decode",
      others:
        "/random-word /validate-word /random-pokemon /number-shortener /json-validator",
    };
    document.querySelectorAll('a[href*="/docs/"]').forEach((a) => {
      const list =
        inside[
          a
            .getAttribute("href")
            .replace(/\.html$/, "")
            .split("/")
            .pop()
        ];
      if (!list || !a.querySelector("h3")) return;
      const chips = el("span", { className: "bdt-eps" });
      list
        .split(" ")
        .forEach((p) => chips.append(el("code", { textContent: p })));
      a.append(chips);
    });
  }

  if (isLegal && header) {
    const toc = el("div", { className: "bdt-toc" });
    header.firstElementChild.append(toc);
    const build = () => {
      const pane = [
        ...document.querySelectorAll("#paneTos, #panePrivacy"),
      ].find((p) => !p.classList.contains("hidden"));
      toc.replaceChildren(
        ...[...(pane?.querySelectorAll("h2") || [])].map((h) => {
          const a = el("a", {
            href: "#",
            textContent: h.textContent.replace(/^\s*\d+\.\s*/, "").trim(),
          });
          a.onclick = (e) => {
            e.preventDefault();
            h.closest("section, div").scrollIntoView({
              behavior: still ? "auto" : "smooth",
              block: "center",
            });
          };
          return a;
        }),
      );
    };
    build();
    document
      .querySelectorAll("#paneTos, #panePrivacy")
      .forEach((p) =>
        new MutationObserver(build).observe(p, { attributeFilter: ["class"] }),
      );
  }

  const footer = document.querySelector("body > footer");
  const guides = ["compv2", "http", "textsplit", "json"];
  const order = isTool ? tools : isDocs ? docs : guide ? guides : null;
  if (order) {
    const names = {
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
    const next = order[(order.indexOf(guide || slug) + 1) % order.length];
    Object.assign(
      names,
      guide
        ? {
            compv2: "Components V2",
            http: "HTTP",
            textsplit: "Text Splitting",
            json: "JSON",
          }
        : {},
    );
    const a = el("a", {
      className: "bdt-next",
      href: guide ? `/${next}/` : (isDocs ? "/docs/" : "/") + next,
    });
    const label = el("span");
    label.append(
      el("small", {
        textContent: guide
          ? "// next guide"
          : isDocs
            ? "// next in the docs"
            : "// next tool",
      }),
      el("b", { textContent: names[next] + "." }),
    );
    a.append(label, el("i", { textContent: "→" }));
    footer ? footer.before(a) : body.append(a);
  }
  const wordmark = el("div", {
    className: "bdt-word-mark",
    textContent: "BDTools.",
  });
  wordmark.setAttribute("aria-hidden", "true");
  body.append(wordmark);

  const nav = document.querySelector("body > nav");
  const brand = nav?.querySelector(
    'a[href="/"], a[href="https://bdtools.xyz"]',
  );
  if (!brand) return;
  const links = el("span", { className: "bdt-links" });
  [
    ["Tools", "/#tools"],
    ["Guides", "/#guides"],
    ["API Docs", "/docs"],
    ["Contact", "/contact"],
  ].forEach(([name, href]) => {
    const a = el("a", { href: home + href, textContent: name });
    if (href !== "/#tools" && href !== "/#guides" && path.startsWith(href))
      a.setAttribute("aria-current", "page");
    links.append(a);
  });
  brand.after(links);
  const search = el("button", {
    type: "button",
    className: "bdt-search",
    textContent: "Ctrl K",
  });
  const controls =
    links.parentElement === nav
      ? nav.querySelector(".tog")
      : brand.parentElement.lastElementChild;
  if (links.parentElement === nav) nav.insertBefore(search, controls);
  else {
    search.style.marginRight = "0";
    controls.prepend(search);
  }

  const pages = [
    ["Embed Builder", "/embed-builder", "Tool"],
    ["Send Embed Builder", "/send-embed-builder", "Tool"],
    ["CompV2 Builder", "/container-builder", "Tool"],
    ["Canvas Builder", "/canvas-builder", "Tool"],
    ["Code Highlighter", "/highlighter", "Tool"],
    ["Code Indenter", "/indenter", "Tool"],
    ["Character Escaper", "/escaper", "Tool"],
    ["Permission Calculator", "/permission-calculator", "Tool"],
    ["Bot Guild List", "https://app.bdtools.xyz/bot-guild-list", "Tool"],
    ["Node Status API", "/docs/node-status", "Docs"],
    ["Guild List API", "/docs/guild-list", "Docs"],
    ["BDScript API", "/docs/bdscript", "Docs"],
    ["Ticket Transcript API", "/docs/ticket-transcript", "Docs"],
    ["Tools API", "/docs/tools", "Docs"],
    ["Others API", "/docs/others", "Docs"],
    ["Components V2 guide", "https://guides.bdtools.xyz/compv2/", "Guide"],
    ["HTTP guide", "https://guides.bdtools.xyz/http/", "Guide"],
    ["Text Splitting guide", "https://guides.bdtools.xyz/textsplit/", "Guide"],
    ["JSON guide", "https://guides.bdtools.xyz/json/", "Guide"],
    ["Home", "/", "Page"],
    ["Contact", "/contact", "Page"],
  ];
  const box = el("dialog", { id: "bdt-palette" });
  box.setAttribute("aria-label", "Search BDTools");
  const input = el("input", {
    placeholder: "Search tools, docs and guides…",
    autocomplete: "off",
  });
  const list = el("div");
  box.append(input, list);
  document.body.append(box);
  let on = 0;
  const results = () => [...list.querySelectorAll("a")];
  const mark = (i) => {
    on = i;
    results().forEach((a, n) => a.classList.toggle("on", n === i));
    results()[i]?.scrollIntoView({ block: "nearest" });
  };
  function fill() {
    const q = input.value.trim().toLowerCase();
    const found = pages.filter(([name, , kind]) =>
      `${name} ${kind}`.toLowerCase().includes(q),
    );
    list.replaceChildren(
      ...found.map(([name, href, kind]) => {
        const a = el("a", {
          href: href.startsWith("/") ? home + href : href,
          textContent: name,
        });
        a.append(el("span", { textContent: kind }));
        return a;
      }),
    );
    if (!found.length) list.append(el("p", { textContent: "No results" }));
    mark(0);
  }
  function open() {
    if (box.open) return box.close();
    input.value = "";
    fill();
    box.showModal();
  }
  search.onclick = open;
  box.addEventListener("click", (e) => e.target === box && box.close());
  input.addEventListener("input", fill);
  input.addEventListener("keydown", (e) => {
    const n = results().length;
    if (!n) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      mark((on + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
    } else if (e.key === "Enter") results()[on].click();
  });
  addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      open();
    }
  });
})();
