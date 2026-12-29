import type { CSSProperties } from "react";

const a = (k: string, d = "0s", extra: CSSProperties = {}) =>
  ({ className: "a", style: { ["--k" as string]: k, ["--d" as string]: d, ...extra } }) as const;

export default function Viz({ kind }: { kind: string }) {
  switch (kind) {
    case "embed":
      return (
        <div className="m-embed">
          <i {...a("kHue")} />
          <div>
            <b {...a("kGrow", ".1s")} />
            <s {...a("kGrow", ".3s")} />
            <s {...a("kGrow", ".5s", { width: "62%" })} />
          </div>
        </div>
      );
    case "send":
      return (
        <div className="m-msg">
          <u />
          <div>
            <b />
            <div className="m-embed a" style={{ ["--k" as string]: "kPop", ["--d" as string]: ".25s" } as CSSProperties}>
              <i />
              <div>
                <b />
                <s />
              </div>
            </div>
          </div>
        </div>
      );
    case "comp":
      return (
        <div className="m-comp">
          <i />
          <div>
            <b {...a("kGrow", ".1s")} />
            <hr {...a("kGrow", ".3s")} />
            <span {...a("kPop", ".5s")}>Buy</span>
            <span {...a("kPop", ".7s")} data-alt>Info</span>
          </div>
        </div>
      );
    case "canvas":
      return (
        <div className="m-card">
          <u />
          <div>
            <b {...a("kGrow", ".2s")} />
            <s {...a("kGrow", ".4s")} />
            <div className="trk"><em {...a("kGrow", ".6s")} /></div>
          </div>
        </div>
      );
    case "hl":
      return (
        <div className="m-code">
          <p><span className="t1 a" style={{ ["--k" as string]: "kHue" } as CSSProperties} /><span className="t2" style={{ width: 38 }} /></p>
          <p><span className="t3 a" style={{ ["--k" as string]: "kHue", ["--d" as string]: ".2s", width: 30 } as CSSProperties} /><span className="t2" style={{ width: 56 }} /><span className="t4 a" style={{ ["--k" as string]: "kHue", ["--d" as string]: ".4s", width: 20 } as CSSProperties} /></p>
          <p><span className="t1 a" style={{ ["--k" as string]: "kHue", ["--d" as string]: ".3s", width: 26 } as CSSProperties} /><span className="t4" style={{ width: 44 }} /></p>
        </div>
      );
    case "ind":
      return (
        <div className="m-ind">
          <p style={{ ["--x" as string]: "0px" } as CSSProperties}><span style={{ width: 42 }} /></p>
          {[[16, 60], [32, 48], [16, 36]].map(([x, w], i) => (
            <p key={i} className="a" style={{ ["--k" as string]: "kIndent", ["--x" as string]: x + "px", ["--d" as string]: (i + 1) / 10 + "s" } as CSSProperties}><span style={{ width: w }} /></p>
          ))}
        </div>
      );
    case "esc":
      return (
        <div className="m-esc">
          <span className="e1 a" style={{ ["--k" as string]: "kSwapOut" } as CSSProperties}>Price: $5;</span>
          <span className="e2 a" style={{ ["--k" as string]: "kSwapIn" } as CSSProperties}>Price: $$c[]5\;</span>
        </div>
      );
    case "perm":
      return (
        <div className="m-perm">
          {[["on", ".1s"], ["", "0s"], ["on", ".4s"]].map(([st, d], i) => (
            <p key={i}>
              <b />
              <span className={"sw " + st}>{st ? <i {...a("kKnob", d)} /> : <i />}</span>
            </p>
          ))}
        </div>
      );
    default:
      return (
        <div className="m-guild">
          {[".1s", ".3s", ".5s"].map((d) => (
            <p key={d} {...a("kPop", d)}><u /><b /><em /></p>
          ))}
        </div>
      );
  }
}
