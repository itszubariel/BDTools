(function () {
  const $ = (id: string) => document.getElementById(id) as any;

  const ldrtxt = $("ldrtxt");
  let dc = 0;
  const di = setInterval(() => {
    dc = (dc + 1) % 4;
    ldrtxt.textContent = "Loading" + ".".repeat(dc);
  }, 350);
  window.addEventListener("load", () => {
    setTimeout(() => {
      $("ldr").classList.add("out");
      setTimeout(() => $("ldr").remove(), 400);
      clearInterval(di);
    }, 900);
  });

  function toast(msg: string, type = "s") {
    const t = document.createElement("div");
    t.className = `toast ${type}`;
    const text = document.createElement("span");
    text.textContent = msg;
    const bar = document.createElement("div");
    bar.className = "tbar";
    t.append(text, bar);
    $("toasts").appendChild(t);
    setTimeout(() => t.remove(), 4500);
  }

  (window as any).toggleTheme = function () {
    const h = document.documentElement;
    const dark = h.classList.toggle("dark");
    h.classList.toggle("light", !dark);
    localStorage.setItem("darkMode", dark ? "enabled" : "disabled");
    $("tog").classList.toggle("on", dark);
  };
  $("tog").classList.toggle(
    "on",
    document.documentElement.classList.contains("dark"),
  );

  const num = (k, label, def = "", hint = "") => ({ k, label, def, hint });
  const color = (k, label, def = "", hint = "") => ({
    k,
    label,
    def,
    hint,
    type: "color",
  });
  const pick = (k, label, options) => ({
    k,
    label,
    def: "",
    type: "enum",
    options,
  });
  const long = (k, label, def = "", hint = "") => ({
    k,
    label,
    def,
    hint,
    type: "long",
  });
  const FONT = pick("font", "Font", ["regular", "bold", "orbitron"]);
  const ALIGN = pick("align", "Align", ["left", "center", "right"]);
  const X = num("x", "X", "40");
  const Y = num("y", "Y", "40");

  const TYPES: any = {
    rect: {
      fn: "canvasRect",
      badge: "container",
      label: "Box",
      fields: [
        X,
        Y,
        num("w", "Width", "240"),
        num("h", "Height", "120"),
        color("color", "Color", "#5865F2"),
        num("radius", "Corner radius", "", "0"),
        num("opacity", "Opacity", "", "100"),
        num("border", "Border width", "", "filled"),
      ],
      required: 5,
    },
    circle: {
      fn: "canvasCircle",
      badge: "section",
      label: "Circle",
      fields: [
        num("x", "Center X", "100"),
        num("y", "Center Y", "100"),
        num("r", "Radius", "60"),
        color("color", "Color", "#5865F2"),
        num("opacity", "Opacity", "", "100"),
        num("border", "Border width", "", "filled"),
      ],
      required: 4,
    },
    gradient: {
      fn: "canvasGradient",
      badge: "thumbnail",
      label: "Gradient",
      fields: [
        num("x", "X", "0"),
        num("y", "Y", "0"),
        num("w", "Width", "600"),
        num("h", "Height", "250"),
        color("from", "From color", "#5865F2"),
        color("to", "To color", "#EB459E"),
        pick("dir", "Direction", ["horizontal", "vertical", "diagonal"]),
        num("radius", "Corner radius", "", "0"),
      ],
      required: 6,
    },
    line: {
      fn: "canvasLine",
      badge: "separator",
      label: "Line",
      fields: [
        num("x", "X1", "40"),
        num("y", "Y1", "200"),
        num("x2", "X2", "360"),
        num("y2", "Y2", "200"),
        color("color", "Color", "#FEE75C"),
        num("width", "Width", "", "2"),
        num("opacity", "Opacity", "", "100"),
      ],
      required: 5,
    },
    progress: {
      fn: "canvasProgressBar",
      badge: "mediagallery",
      label: "Progress Bar",
      fields: [
        X,
        Y,
        num("w", "Width", "300"),
        num("h", "Height", "24"),
        num("percent", "Percent", "65"),
        color("color", "Color", "#5865F2"),
        color("back", "Background color", "", "#2C2F33"),
        num("radius", "Corner radius", "", "round"),
      ],
      required: 6,
    },
    text: {
      fn: "canvasText",
      badge: "textdisplay",
      label: "Text",
      fields: [
        long("text", "Text", "Hello $username"),
        X,
        Y,
        num("size", "Size (8-200)", "32"),
        color("color", "Color", "", "white"),
        ALIGN,
        num("max", "Max width", "", "none"),
        FONT,
      ],
      required: 4,
    },
    wrap: {
      fn: "canvasWrapText",
      badge: "textdisplay",
      label: "Wrapped Text",
      fields: [
        long("text", "Text", "A longer block of text that wraps."),
        X,
        Y,
        num("w", "Width", "320"),
        num("size", "Size (8-200)", "24"),
        color("color", "Color", "", "white"),
        ALIGN,
        num("lines", "Max lines (2-50)", "", "10"),
        FONT,
      ],
      required: 5,
    },
    image: {
      fn: "canvasImage",
      badge: "thumbnail",
      label: "Image",
      fields: [
        long(
          "url",
          "Image URL",
          "https://cdn.discordapp.com/embed/avatars/1.png",
        ),
        X,
        Y,
        num("w", "Width", "128"),
        num("h", "Height", "128"),
        num("radius", "Corner radius", "", "0"),
        pick("fit", "Fit", ["cover", "contain", "stretch"]),
        num("opacity", "Opacity", "", "100"),
      ],
      required: 5,
    },
    avatar: {
      fn: "canvasAvatar",
      badge: "select",
      label: "Avatar",
      fields: [
        long("user", "User ID", "$authorID"),
        X,
        Y,
        num("size", "Size", "96"),
        pick("shape", "Shape", ["circle", "rounded", "square"]),
      ],
      required: 4,
    },
    emoji: {
      fn: "canvasEmoji",
      badge: "button",
      label: "Emoji",
      fields: [
        long("emoji", "Custom emoji", "", "<:name:id>"),
        X,
        Y,
        num("size", "Size", "64"),
      ],
      required: 4,
    },
    blur: {
      fn: "canvasBlur",
      badge: "actionrow",
      label: "Blur",
      fields: [num("amount", "Amount (1-50)", "", "10")],
      required: 0,
    },
  };

  const CANVAS_FIELDS = [
    long("id", "Canvas ID", "card"),
    num("width", "Width", "600"),
    num("height", "Height", "250"),
    color("bg", "Background", "#23272A", "transparent"),
    long("file", "File name (.png or .jpg)", "", "canvas.jpg"),
    pick("embed", "Show in an embed", ["yes"]),
  ];

  const blank = (fields) =>
    Object.fromEntries(fields.map((f) => [f.k, f.def || ""]));
  let uid = 0;
  const layer = (type: string, values = {}) => ({
    uid: ++uid,
    type,
    values: { ...blank(TYPES[type].fields), ...values },
  });

  function example() {
    return {
      canvas: { ...blank(CANVAS_FIELDS), file: "card.png" },
      layers: [
        layer("gradient", {
          from: "#1e2140",
          to: "#313a8c",
          dir: "diagonal",
          radius: "24",
        }),
        layer("avatar", { x: "32", y: "61", size: "128" }),
        layer("text", {
          text: "$username",
          x: "188",
          y: "66",
          size: "40",
          max: "380",
          font: "bold",
        }),
        layer("text", {
          text: "Level 12",
          x: "188",
          y: "118",
          size: "24",
          color: "#B5BAFF",
        }),
        layer("progress", {
          x: "188",
          y: "158",
          w: "380",
          h: "26",
          back: "#12142b",
        }),
      ],
    };
  }

  let state: any;
  let selected = 0;
  const LS_KEY = "bdtools_canvas_state";
  const PRESETS_KEY = "bdtools_canvas_presets";

  function restore(data) {
    uid = 0;
    return {
      canvas: { ...blank(CANVAS_FIELDS), ...data.canvas },
      layers: data.layers
        .filter((l) => TYPES[l.type])
        .map((l) => layer(l.type, l.values)),
    };
  }

  function read(key: string) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch (e) {
      return null;
    }
  }
  function write(key: string, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      toast("Could not save in this browser", "e");
    }
  }

  function escapeArg(value) {
    const s = String(value ?? "").replace(/\r?\n/g, "\\n");
    let out = "";
    let depth = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === "\\" && i + 1 < s.length) {
        out += c + s[++i];
        continue;
      }
      if (c === "$") {
        const call = /^\$[A-Za-z]+\[/.exec(s.slice(i));
        if (call) {
          depth++;
          out += call[0];
          i += call[0].length - 1;
          continue;
        }
      }
      if (c === "]") {
        if (depth) depth--;
        else out += "\\";
      }
      if (c === ";" && !depth) out += "\\";
      out += c;
    }
    return out;
  }

  function call(name: string, args: string[], required: number) {
    let end = args.length;
    while (end > required && args[end - 1] === "") end--;
    return `$${name}[${args.slice(0, end).join(";")}]`;
  }

  function generate() {
    const c = state.canvas;
    const id = escapeArg(c.id || "canvas");
    const file = c.file.trim();
    const lines = [
      "$nomention",
      call("canvasCreate", [id, c.width, c.height, c.bg].map(String), 3),
    ];
    for (const l of state.layers) {
      const type = TYPES[l.type];
      const args = type.fields.map((f) => escapeArg(l.values[f.k]));
      lines.push(call(type.fn, [id, ...args], type.required + 1));
    }
    lines.push(call("canvasAttach", [id, escapeArg(file)], 1));
    if (c.embed) lines.push(`$image[attachment://${file || "canvas.jpg"}]`);
    return lines.join("\n");
  }

  const number = (v, fallback: number) => {
    const s = String(v ?? "").trim();
    return s !== "" && Number.isFinite(Number(s)) ? Number(s) : fallback;
  };
  const clamp = (v: number, a: number, b: number) =>
    Math.min(b, Math.max(a, v));
  const paint = (v, fallback: string) => {
    const s = String(v ?? "").trim();
    if (/^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s))
      return "#" + s.replace("#", "");
    return CSS.supports("color", s) ? s : fallback;
  };
  const sample = (v) =>
    String(v ?? "")
      .replace(/\\n/g, " ")
      .replace(/\$username(\[[^\]]*\])?/g, "Username")
      .replace(/\\([;\]\\])/g, "$1");

  const fontOf = (size: number, font: string) =>
    font === "orbitron"
      ? `600 ${size}px Orbitron, sans-serif`
      : `${font === "bold" ? 700 : 400} ${size}px Geist, sans-serif`;

  const images = new Map();
  function picture(url: string) {
    if (!/^https?:\/\//i.test(url)) return null;
    let img = images.get(url);
    if (!img) {
      img = new Image();
      img.onload = draw;
      img.src = url;
      images.set(url, img);
    }
    return img.complete && img.naturalWidth ? img : null;
  }

  function shape(ctx, x, y, w, h, radius) {
    ctx.beginPath();
    ctx.roundRect(
      x,
      y,
      Math.max(0, w),
      Math.max(0, h),
      clamp(radius, 0, Math.max(0, Math.min(w, h) / 2)),
    );
  }

  function placeholder(ctx, x, y, w, h, radius, label) {
    shape(ctx, x, y, w, h, radius);
    ctx.fillStyle = "#4e5058";
    ctx.fill();
    ctx.fillStyle = "#dbdee1";
    ctx.font = fontOf(clamp(h / 5, 9, 22), "regular");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x + w / 2, y + h / 2, Math.max(1, w));
  }

  function put(ctx, img, x, y, w, h, radius, fit) {
    ctx.save();
    shape(ctx, x, y, w, h, radius);
    ctx.clip();
    if (fit === "stretch") ctx.drawImage(img, x, y, w, h);
    else {
      const k = (fit === "contain" ? Math.min : Math.max)(
        w / img.naturalWidth,
        h / img.naturalHeight,
      );
      const dw = img.naturalWidth * k;
      const dh = img.naturalHeight * k;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    }
    ctx.restore();
  }

  function wrapLines(ctx, text: string, width: number, max: number) {
    const lines: string[] = [];
    for (const paragraph of text.split("\n")) {
      let line = "";
      for (let word of paragraph.split(" ")) {
        const next = line ? line + " " + word : word;
        if (ctx.measureText(next).width <= width) {
          line = next;
          continue;
        }
        if (line) lines.push(line);
        while (word.length > 1 && ctx.measureText(word).width > width) {
          let n = word.length - 1;
          while (n > 1 && ctx.measureText(word.slice(0, n)).width > width) n--;
          lines.push(word.slice(0, n));
          word = word.slice(n);
        }
        line = word;
      }
      lines.push(line);
    }
    return lines.slice(0, max);
  }

  const painters: any = {
    rect(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      const w = number(v.w, 0);
      const h = number(v.h, 0);
      const radius = number(v.radius, 0);
      const border = number(v.border, 0);
      ctx.globalAlpha = clamp(number(v.opacity, 100), 0, 100) / 100;
      ctx.fillStyle = ctx.strokeStyle = paint(v.color, "#5865F2");
      if (border > 0) {
        shape(
          ctx,
          x + border / 2,
          y + border / 2,
          w - border,
          h - border,
          radius,
        );
        ctx.lineWidth = border;
        ctx.stroke();
      } else {
        shape(ctx, x, y, w, h, radius);
        ctx.fill();
      }
      return [x, y, w, h];
    },
    circle(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      const r = Math.max(0, number(v.r, 0));
      const border = number(v.border, 0);
      ctx.globalAlpha = clamp(number(v.opacity, 100), 0, 100) / 100;
      ctx.fillStyle = ctx.strokeStyle = paint(v.color, "#5865F2");
      ctx.beginPath();
      ctx.arc(x, y, border > 0 ? Math.max(0, r - border / 2) : r, 0, 7);
      if (border > 0) {
        ctx.lineWidth = border;
        ctx.stroke();
      } else ctx.fill();
      return [x - r, y - r, r * 2, r * 2];
    },
    gradient(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      const w = number(v.w, 0);
      const h = number(v.h, 0);
      const g = ctx.createLinearGradient(
        x,
        y,
        v.dir === "vertical" ? x : x + w,
        v.dir === "vertical" || v.dir === "diagonal" ? y + h : y,
      );
      g.addColorStop(0, paint(v.from, "#5865F2"));
      g.addColorStop(1, paint(v.to, "#EB459E"));
      ctx.fillStyle = g;
      shape(ctx, x, y, w, h, number(v.radius, 0));
      ctx.fill();
      return [x, y, w, h];
    },
    line(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      const x2 = number(v.x2, 0);
      const y2 = number(v.y2, 0);
      ctx.globalAlpha = clamp(number(v.opacity, 100), 0, 100) / 100;
      ctx.strokeStyle = paint(v.color, "#FEE75C");
      ctx.lineWidth = Math.max(0.1, number(v.width, 2));
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      return [
        Math.min(x, x2) - 6,
        Math.min(y, y2) - 6,
        Math.abs(x2 - x) + 12,
        Math.abs(y2 - y) + 12,
      ];
    },
    progress(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      const w = number(v.w, 0);
      const h = number(v.h, 0);
      const radius = number(v.radius, h / 2);
      const part = clamp(number(v.percent, 50), 0, 100) / 100;
      shape(ctx, x, y, w, h, radius);
      ctx.fillStyle = paint(v.back, "#2C2F33");
      ctx.fill();
      if (part > 0) {
        ctx.clip();
        shape(ctx, x, y, w * part, h, radius);
        ctx.fillStyle = paint(v.color, "#5865F2");
        ctx.fill();
      }
      return [x, y, w, h];
    },
    text(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      let size = clamp(number(v.size, 32), 8, 200);
      const text = sample(v.text);
      const max = number(v.max, 0);
      ctx.font = fontOf(size, v.font);
      let width = ctx.measureText(text).width;
      if (max > 0 && width > max) {
        size *= max / width;
        ctx.font = fontOf(size, v.font);
        width = max;
      }
      ctx.fillStyle = paint(v.color, "#FFFFFF");
      ctx.textAlign = v.align || "left";
      ctx.textBaseline = "top";
      ctx.fillText(text, x, y);
      const left =
        v.align === "center"
          ? x - width / 2
          : v.align === "right"
            ? x - width
            : x;
      return [left, y, width, size * 1.2];
    },
    wrap(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      const w = Math.max(1, number(v.w, 320));
      const size = clamp(number(v.size, 24), 8, 200);
      ctx.font = fontOf(size, v.font);
      ctx.fillStyle = paint(v.color, "#FFFFFF");
      ctx.textAlign = v.align || "left";
      ctx.textBaseline = "top";
      const text = sample(String(v.text).replace(/\\n|\r?\n/g, "\u0001"));
      const lines = wrapLines(
        ctx,
        text.replace(/\u0001/g, "\n"),
        w,
        clamp(number(v.lines, 10), 2, 50),
      );
      const at =
        v.align === "center" ? x + w / 2 : v.align === "right" ? x + w : x;
      lines.forEach((line, i) => ctx.fillText(line, at, y + i * size * 1.25));
      return [x, y, w, lines.length * size * 1.25];
    },
    image(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      const w = number(v.w, 128);
      const h = number(v.h, 128);
      const radius = number(v.radius, 0);
      const img = picture(String(v.url).trim());
      ctx.globalAlpha = clamp(number(v.opacity, 100), 0, 100) / 100;
      if (img) put(ctx, img, x, y, w, h, radius, v.fit);
      else placeholder(ctx, x, y, w, h, radius, "image");
      return [x, y, w, h];
    },
    avatar(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      const s = number(v.size, 96);
      const radius =
        v.shape === "square" ? 0 : v.shape === "rounded" ? s * 0.2 : s / 2;
      const img = picture("https://cdn.discordapp.com/embed/avatars/0.png");
      if (img) put(ctx, img, x, y, s, s, radius, "cover");
      else placeholder(ctx, x, y, s, s, radius, "avatar");
      return [x, y, s, s];
    },
    emoji(ctx, v) {
      const x = number(v.x, 0);
      const y = number(v.y, 0);
      const s = number(v.size, 64);
      const id = /<a?:\w+:(\d+)>/.exec(v.emoji)?.[1];
      const img =
        id && picture(`https://cdn.discordapp.com/emojis/${id}.png?size=256`);
      if (img) put(ctx, img, x, y, s, s, 0, "contain");
      else placeholder(ctx, x, y, s, s, s / 5, "emoji");
      return [x, y, s, s];
    },
    blur(ctx, v) {
      const copy = document.createElement("canvas");
      copy.width = ctx.canvas.width;
      copy.height = ctx.canvas.height;
      copy.getContext("2d").drawImage(ctx.canvas, 0, 0);
      ctx.clearRect(0, 0, copy.width, copy.height);
      ctx.filter = `blur(${clamp(number(v.amount, 10), 1, 50)}px)`;
      ctx.drawImage(copy, 0, 0);
      return null;
    },
  };

  const view = $("preview") as HTMLCanvasElement;
  const top = $("handles") as HTMLCanvasElement;
  let boxes: any[] = [];

  function draw() {
    const width = clamp(Math.round(number(state.canvas.width, 600)), 1, 2000);
    const height = clamp(Math.round(number(state.canvas.height, 250)), 1, 2000);
    view.width = top.width = width;
    view.height = top.height = height;
    const ctx = view.getContext("2d");
    if (state.canvas.bg.trim()) {
      ctx.fillStyle = paint(state.canvas.bg, "transparent");
      ctx.fillRect(0, 0, width, height);
    }
    boxes = [];
    for (const l of state.layers) {
      ctx.save();
      const box = painters[l.type](ctx, l.values);
      ctx.restore();
      if (box) boxes.push({ uid: l.uid, box });
    }
    const on = boxes.find((b) => b.uid === selected);
    if (on) {
      const g = top.getContext("2d");
      const [x, y, w, h] = on.box;
      g.strokeStyle = "#ffffff";
      g.lineWidth = Math.max(1, width / 500);
      g.strokeRect(x, y, w, h);
      g.setLineDash([6, 6]);
      g.strokeStyle = "#5865F2";
      g.strokeRect(x, y, w, h);
    }
  }

  function warnings() {
    const c = state.canvas;
    const width = number(c.width, 0);
    const height = number(c.height, 0);
    const list: string[] = [];
    const count = (...types) =>
      state.layers.filter((l) => types.includes(l.type)).length;
    if (width > 2000 || height > 2000)
      list.push("A side can be at most 2000 pixels.");
    if (width * height > 1500000)
      list.push("The canvas can have at most 1.5 million pixels in total.");
    if (!String(c.width).trim() || !String(c.height).trim())
      list.push("The canvas needs a width and a height.");
    if (count("blur") > 2) list.push("A canvas can be blurred at most twice.");
    if (count("image", "avatar", "emoji") > 6)
      list.push("Max 6 images, avatars and emojis per canvas.");
    if (c.file.trim() && !/\.(png|jpg)$/i.test(c.file.trim()))
      list.push("The file name should end with .png or .jpg.");
    state.layers.forEach((l, i) => {
      const type = TYPES[l.type];
      const name = `Layer ${i + 1} (${type.label})`;
      const missing = type.fields
        .slice(0, type.required)
        .filter((f) => f.k !== "text" && !String(l.values[f.k]).trim());
      if (missing.length)
        list.push(`${name} needs: ${missing.map((f) => f.label).join(", ")}.`);
      if (l.values.text?.length > 500)
        list.push(`${name}: text can have at most 500 characters.`);
    });
    return list;
  }

  function update() {
    draw();
    $("warnings").replaceChildren(
      ...warnings().map((w) =>
        Object.assign(document.createElement("li"), { textContent: w }),
      ),
    );
    write(LS_KEY, state);
  }

  const el = (tag: string, props = {}) =>
    Object.assign(document.createElement(tag), props) as any;

  function fieldRows(fields, values, changed) {
    return fields.map((f) => {
      const row = el("label", {
        className: "field" + (f.type === "long" ? " wide" : ""),
      });
      row.append(el("span", { className: "slabel", textContent: f.label }));
      const set = (value) => {
        values[f.k] = value;
        changed();
      };
      if (f.type === "enum") {
        const select = el("select", { className: "finput" });
        const none = f.k === "embed" ? "no" : "default";
        select.append(el("option", { value: "", textContent: none }));
        f.options.forEach((o) =>
          select.append(el("option", { value: o, textContent: o })),
        );
        select.value = values[f.k];
        select.onchange = () => set(select.value);
        row.append(select);
        return row;
      }
      const input = el("input", {
        className: "finput",
        value: values[f.k],
        placeholder: f.hint || "",
        spellcheck: false,
      });
      input.dataset.key = f.k;
      input.oninput = () => set(input.value);
      if (f.type !== "color") {
        row.append(input);
        return row;
      }
      const swatch = el("input", { type: "color" });
      const sync = () => {
        const hex = paint(input.value, "");
        if (/^#[0-9a-f]{6}$/i.test(hex)) swatch.value = hex;
      };
      sync();
      input.addEventListener("input", sync);
      swatch.oninput = () => {
        input.value = swatch.value.toUpperCase();
        set(input.value);
      };
      const wrap = el("div", { className: "color-row" });
      wrap.append(swatch, input);
      row.append(wrap);
      return row;
    });
  }

  const chevron =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>';

  function select(id: number) {
    selected = id;
    const hit = state.layers.find((l) => l.uid === id);
    if (hit) hit.collapsed = false;
    renderLayers();
    draw();
  }

  let dragged: any = null;
  function makeDraggable(block, handle, l) {
    handle.draggable = true;
    handle.addEventListener("dragstart", (e) => {
      dragged = l;
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(l.uid));
      e.dataTransfer.setDragImage(block, 0, 0);
      setTimeout(() => block.classList.add("dragging"), 0);
    });
    handle.addEventListener("dragend", () => {
      dragged = null;
      block.classList.remove("dragging");
    });
    block.addEventListener("dragover", (e) => {
      if (!dragged || dragged === l) return;
      e.preventDefault();
      block.classList.add("drag-over");
    });
    block.addEventListener("dragleave", () =>
      block.classList.remove("drag-over"),
    );
    block.addEventListener("drop", (e) => {
      e.preventDefault();
      if (!dragged || dragged === l) return;
      const to = state.layers.indexOf(l);
      state.layers.splice(state.layers.indexOf(dragged), 1);
      state.layers.splice(to, 0, dragged);
      renderLayers();
      update();
    });
  }

  function renderLayers() {
    const seen: any = {};
    $("components-root").replaceChildren(
      ...state.layers.map((l, i) => {
        const type = TYPES[l.type];
        seen[l.type] = (seen[l.type] || 0) + 1;
        const block = el("div", {
          className: "comp-block" + (l.uid === selected ? " on" : ""),
        });
        const header = el("div", { className: "comp-actions" });
        const left = el("div", { className: "comp-side" });
        const right = el("div", { className: "comp-side" });
        const handle = el("span", {
          className: "drag-handle",
          textContent: "⠿",
          title: "Drag to reorder",
        });
        left.append(
          handle,
          el("span", {
            className: "type-badge " + type.badge,
            textContent: type.label,
          }),
          el("span", {
            className: "comp-num",
            textContent: "#" + seen[l.type],
          }),
        );
        const button = (title, action, kind = "") => {
          const b = el("button", {
            type: "button",
            className: "icon-btn " + kind,
            title,
            ariaLabel: title,
          });
          b.onclick = action;
          right.append(b);
          return b;
        };
        button("Duplicate", () => {
          const copy = layer(l.type, l.values);
          state.layers.splice(i + 1, 0, copy);
          selected = copy.uid;
          renderLayers();
          update();
        }).textContent = "⧉";
        button(
          "Collapse",
          () => {
            l.collapsed = !l.collapsed;
            renderLayers();
          },
          l.collapsed ? "flipped" : "",
        ).innerHTML = chevron;
        button(
          "Remove",
          () => {
            state.layers.splice(i, 1);
            renderLayers();
            update();
          },
          "danger",
        ).textContent = "✕";
        header.append(left, right);
        const body = el("div", { className: "fields" });
        body.hidden = !!l.collapsed;
        body.append(...fieldRows(type.fields, l.values, update));
        block.append(header, body);
        block.addEventListener("focusin", (e) => {
          if (selected === l.uid || !body.contains(e.target)) return;
          selected = l.uid;
          document
            .querySelectorAll(".comp-block.on")
            .forEach((b) => b.classList.remove("on"));
          block.classList.add("on");
          draw();
        });
        makeDraggable(block, handle, l);
        return block;
      }),
    );
    if (!state.layers.length)
      $("components-root").append(
        el("p", {
          className: "pv-empty",
          textContent: "Add a layer to start drawing…",
        }),
      );
  }

  function renderAll() {
    selected = 0;
    $("output-text").value = "";
    $("canvas-fields").replaceChildren(
      ...fieldRows(CANVAS_FIELDS, state.canvas, update),
    );
    renderLayers();
    update();
  }

  [...Object.keys(TYPES).filter((t) => t !== "rect"), "rect"].forEach(
    (type, i, all) => {
      const info = TYPES[type];
      const b = el("button", {
        type: "button",
        className:
          "btn " + (i === all.length - 1 ? "btn-primary" : "btn-ghost"),
        textContent: "+ " + info.label,
      });
      b.onclick = () => {
        const added = layer(type);
        state.layers.push(added);
        selected = added.uid;
        renderLayers();
        update();
        const n = state.layers.filter((l) => l.type === type).length;
        toast(`${info.label} #${n} added`);
      };
      $("add-bar").append(b);
    },
  );

  let drag: any = null;
  const point = (e: PointerEvent) => {
    const r = top.getBoundingClientRect();
    return [
      ((e.clientX - r.left) * top.width) / r.width,
      ((e.clientY - r.top) * top.height) / r.height,
    ];
  };
  top.addEventListener("pointerdown", (e) => {
    const [px, py] = point(e);
    const inside = ({ box: [x, y, w, h] }) =>
      px >= x && px <= x + w && py >= y && py <= y + h;
    const hit =
      boxes.find((b) => b.uid === selected && inside(b)) ||
      [...boxes].reverse().find(inside);
    select(hit ? hit.uid : 0);
    if (!hit) return;
    const l = state.layers.find((l) => l.uid === hit.uid);
    const keys = ["x", "y", "x2", "y2"].filter(
      (k) => k in l.values && Number.isFinite(number(l.values[k], NaN)),
    );
    drag = {
      l,
      px,
      py,
      start: keys.map((k) => [k, Number(l.values[k])]),
    };
    top.setPointerCapture(e.pointerId);
  });
  top.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const [px, py] = point(e);
    for (const [k, from] of drag.start) {
      const by = k.startsWith("x") ? px - drag.px : py - drag.py;
      drag.l.values[k] = String(Math.round((from as number) + by));
      const input = document.querySelector(
        `.comp-block.on input[data-key="${k}"]`,
      ) as HTMLInputElement;
      if (input) input.value = drag.l.values[k];
    }
    update();
  });
  const drop = () => (drag = null);
  top.addEventListener("pointerup", drop);
  top.addEventListener("pointercancel", drop);

  function measure() {
    const text = $("measure-text").value;
    const size = $("measure-size").value;
    const font = $("measure-font").value;
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = fontOf(clamp(number(size, 32), 8, 200), font);
    $("measure-result").textContent =
      `About ${Math.round(ctx.measureText(sample(text)).width)}px wide`;
    $("measure-code").value = call(
      "canvasMeasureText",
      [escapeArg(text), size, font],
      2,
    );
  }
  ["measure-text", "measure-size", "measure-font"].forEach((id) =>
    $(id).addEventListener("input", measure),
  );

  $("example-btn").onclick = () => {
    if (
      state.layers.length &&
      !confirm("Replace your canvas with the example?")
    )
      return;
    state = example();
    renderAll();
  };
  $("clear-btn").onclick = () => {
    if (!confirm("Remove every layer?")) return;
    state.layers = [];
    renderAll();
    toast("Cleared");
  };
  $("generate-btn").onclick = () => {
    $("output-text").value = generate();
    toast("Code generated");
  };
  $("copy-output").onclick = () => {
    if (!$("output-text").value) return toast("Generate the code first", "e");
    navigator.clipboard.writeText($("output-text").value).then(
      () => toast("Copied to clipboard"),
      () => toast("Could not copy", "e"),
    );
  };

  const show = (id: string, on: boolean) =>
    ($(id).style.display = on ? "flex" : "none");
  ["save-preset-modal", "preset-modal"].forEach((id) =>
    $(id).addEventListener(
      "click",
      (e) => e.target.id === id && show(id, false),
    ),
  );
  $("save-preset").onclick = () => {
    $("preset-name-input").value = "";
    show("save-preset-modal", true);
    $("preset-name-input").focus();
  };
  $("close-save-preset-modal").onclick = $("cancel-save-preset").onclick = () =>
    show("save-preset-modal", false);
  $("confirm-save-preset").onclick = () => {
    const name = $("preset-name-input").value.trim();
    if (!name) return toast("Enter a preset name", "e");
    const presets = (read(PRESETS_KEY) || []).filter((p) => p.name !== name);
    presets.push({ name, data: state });
    write(PRESETS_KEY, presets);
    show("save-preset-modal", false);
    toast("Preset saved");
  };
  $("preset-name-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("confirm-save-preset").click();
  });

  function renderPresets() {
    const presets = read(PRESETS_KEY) || [];
    $("no-presets").style.display = presets.length ? "none" : "block";
    $("preset-list").replaceChildren(
      ...presets.map((preset, i) => {
        const row = el("div", { className: "preset-row" });
        const load = el("button", {
          className: "btn btn-primary",
          textContent: "Load",
        });
        load.onclick = () => {
          state = restore(preset.data);
          renderAll();
          show("preset-modal", false);
        };
        const remove = el("button", {
          className: "btn btn-ghost",
          textContent: "Delete",
        });
        remove.onclick = () => {
          presets.splice(i, 1);
          write(PRESETS_KEY, presets);
          renderPresets();
        };
        row.append(el("span", { textContent: preset.name }), load, remove);
        return row;
      }),
    );
  }
  $("load-preset").onclick = () => {
    renderPresets();
    show("preset-modal", true);
  };
  $("close-preset-modal").onclick = () => show("preset-modal", false);

  const saved = read(LS_KEY);
  state = saved?.layers ? restore(saved) : example();
  renderAll();
  measure();
  document.fonts.load(fontOf(32, "orbitron"));
  document.fonts.load(fontOf(32, "bold"));
  document.fonts.load(fontOf(32, "regular"));
  document.fonts.addEventListener("loadingdone", () => {
    draw();
    measure();
  });
})();
