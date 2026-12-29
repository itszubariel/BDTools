import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const googleUA = [{ type: "header", key: "user-agent", value: ".*[Gg]oogle.*" }];
const icons = ["favicon.ico", "favicon-48x48.png", "icon-192.png", "apple-touch-icon.png"];

export default {
  distDir: process.env.NEXT_DIST || ".next",
  typescript: { ignoreBuildErrors: Boolean(process.env.NEXT_DIST) },
  turbopack: { root: here },
  async rewrites() {
    return {
      beforeFiles: [
        ...icons.map((file) => ({ source: `/${file}`, has: googleUA, destination: `/default-icons/${file}` })),
        { source: "/function-tag-list", destination: "https://botdesignerdiscord.com/public/api/function_tag_list" },
      ],
    };
  },
  async redirects() {
    return [{ source: "/permission-calc", destination: "/permission-calculator", permanent: true }];
  },
};
