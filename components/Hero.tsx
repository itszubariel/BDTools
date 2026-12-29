"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Scramble from "./Scramble";
import Stage from "./Stage";

const NOUNS = ["embeds", "rank cards", "shop menus"];

export default function Hero() {
  const [noun, setNoun] = useState(0);
  return (
    <section className="hero-sec">
      <div className="wrap hero">
        <div>
          <h1>
            <span className="hw">
              <motion.span initial={{ y: "110%", rotate: 6 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
                Build{" "}
                <span className="hl"><Scramble text="BDFD" delay={700} /></span>
              </motion.span>
            </span>
            <span className="hw slot">
              <motion.span initial={{ y: "110%", rotate: 6 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={noun}
                    className="noun"
                    initial={{ y: "70%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-70%", opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {NOUNS[noun]}
                  </motion.span>
                </AnimatePresence>
                <i className="nc" />
              </motion.span>
            </span>
            <span className="hw">
              <motion.span initial={{ y: "110%", rotate: 6 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                visually.
              </motion.span>
            </span>
          </h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }}>
            Free tools, guides and an API for Bot Designer for Discord. Design the message, copy the code, paste it into your command.
          </motion.p>
          <motion.div className="actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}>
            <a className="btn primary" href="#tools">Browse tools <i>→</i></a>
            <a className="btn" href="/docs">API docs</a>
          </motion.div>
        </div>
        <motion.div
          className="stage"
          initial={{ opacity: 0, y: 60, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Stage onScene={setNoun} />
        </motion.div>
      </div>
    </section>
  );
}
