import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Pipeline from "@/components/Pipeline";
import ToolCard from "@/components/ToolCard";
import ApiTerm from "@/components/ApiTerm";
import Counter from "@/components/Counter";
import Scramble from "@/components/Scramble";
import Loader from "@/components/Loader";
import SmoothScroll from "@/components/SmoothScroll";
import { Head, Reveal } from "@/components/Reveal";
import { docs, game, guides, people, tools } from "@/lib/data";
import "./home.css";

const stats: [number, string, string][] = [
  [9, "", "tools"],
  [23, "", "API endpoints"],
  [50, "", "guide pages"],
  [0, "", "installs"],
];

export default function Home() {
  return (
    <div className="home">
      <Loader />
      <SmoothScroll />
      <main>
        <Hero />

        <div className="wrap stats">
          {stats.map(([n, s, l], i) => (
            <Reveal key={l} delay={i * 0.08} y={20}>
              <div className="stat">
                <b><Counter to={n} suffix={s} /></b>
                <span>{l}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Manifesto />

        <section id="tools">
          <div className="wrap">
            <Head title="Nine tools. Zero installs." sub="Pick one, fill it in, copy the BDFD code. Hover a card to see what it does." />
            <div className="grid">
              {tools.map((t, i) => (
                <ToolCard key={t.href} tool={t} index={i} />
              ))}
            </div>
          </div>
        </section>

        <Pipeline />

        <section id="guides">
          <div className="wrap">
            <Head title="Guides that explain it properly." sub="Step by step guides for the trickier parts of BDFD." />
            <div className="guides">
              {guides.map((g, i) => (
                <Reveal key={g.slug} delay={i * 0.07} y={24}>
                  <a className="guide" href={`https://guides.bdtools.xyz/${g.slug}/`}>
                    <h3>{g.title}</h3>
                    <p>{g.desc}</p>
                    <span className="dots" aria-hidden>
                      {Array.from({ length: g.pages }, (_, k) => (
                        <i key={k} style={{ ["--i" as string]: k }} />
                      ))}
                    </span>
                    <b>{g.pages}<small> pages</small></b>
                    <em>→</em>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="game">
          <div className="wrap">
            <Head title="Think you know BDFD?" sub="Prove it in our daily trivia game. Seven questions, new ones every day." />
            <Reveal y={40}>
              <div className="game">
                <a className="game-art" href={game.href} tabIndex={-1} aria-hidden>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/bdfillion.png" alt="" width={1200} height={630} loading="lazy" />
                </a>
                <div className="game-text">
                  <h3>{game.title}</h3>
                  <p>{game.desc}</p>
                  <div className="game-links">
                    <a className="btn primary" href={game.href}>Play today’s run <i>→</i></a>
                    <a className="btn" href="https://github.com/itszubariel/bdfillion">GitHub</a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="api">
          <div className="wrap api">
            <div>
              <Head title="An API for your commands." sub="23 endpoints you can call with $httpGet and $httpPost. Protected ones need an API key from your Discord login." />
              <div className="chips">
                {docs.map(([s, n]) => (
                  <a key={s} href={`/docs/${s}`}>{n}</a>
                ))}
              </div>
            </div>
            <Reveal y={40}>
              <ApiTerm />
            </Reveal>
          </div>
        </section>

        <section>
          <div className="wrap">
            <Head title="Built with help." sub="The people who helped build and test BDTools." />
            <ul className="people">
              {people.map((p, i) => (
                <li key={p.name}>
                  <Reveal delay={(i % 3) * 0.08} y={20}>
                    <div className="person">
                      <u>{p.name[0].toUpperCase()}</u>
                      <div>
                        <b>{p.url ? <a href={p.url} target="_blank" rel="noopener">{p.name}</a> : p.name}</b>
                        <span>{p.note}</span>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div className="wrap">
            <Reveal y={50}>
              <div className="cta">
                <h2><Scramble text="Missing a tool?" /></h2>
                <p>Tell us what you would like to see next.</p>
                <div className="actions">
                  <a className="btn primary" href="/contact">Contact us <i>→</i></a>
                  <a className="btn" href="https://github.com/itszubariel/BDTools">GitHub</a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

    </div>
  );
}
