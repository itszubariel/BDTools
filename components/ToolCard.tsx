"use client";
import { motion } from "motion/react";
import { useState } from "react";
import Viz from "./Viz";
import type { Tool } from "@/lib/data";

export default function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  const [play, setPlay] = useState(false);
  const external = tool.href.startsWith("http");
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onViewportEnter={() => setTimeout(() => setPlay(true), 500 + (index % 3) * 100)}
    >
      <div>
        <a
          href={tool.href}
          {...(external ? { target: "_blank", rel: "noopener" } : {})}
          className={"card" + (play ? " play" : "")}
        >
          <div className="viz"><Viz kind={tool.viz} /></div>
          <span className={"tag t-" + tool.tag.toLowerCase()}>{tool.tag}</span>
          <h3>{tool.title}</h3>
          <p>{tool.desc}</p>
        </a>
      </div>
    </motion.div>
  );
}
