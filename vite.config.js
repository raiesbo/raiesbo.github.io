import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { defineConfig } from "vite";

const DATA = resolve(import.meta.dirname, "src/config/messages.js");
const RENDERER = resolve(import.meta.dirname, "src/render/renderCv.js");

// In dev, load through Vite's module graph so edits to the data, the renderer or anything
// they import show up without a restart. In a build, a plain import is enough.
const load = (file, server) => server
    ? server.ssrLoadModule(file)
    : import(pathToFileURL(file).href);

// Writes the CV into index.html at build time (and on every dev request), replacing
// <!--cv:name--> placeholders, so the served HTML already holds the whole CV:
// crawlers, link previews and print need no JavaScript.
function prerenderCv() {
    return {
        name: "prerender-cv",
        async transformIndexHtml(html, ctx) {
            const { default: messages } = await load(DATA, ctx.server);
            const { default: renderCv } = await load(RENDERER, ctx.server);
            const parts = renderCv(messages);

            const output = html.replace(/<!--cv:([a-z-]+)-->/g, (match, key) => {
                if (!(key in parts)) throw new Error(`prerender-cv: no content for placeholder ${match}`);
                return parts[key];
            });

            const unused = Object.keys(parts).filter(key => !html.includes(`<!--cv:${key}-->`));
            if (unused.length) throw new Error(`prerender-cv: index.html has no placeholder for ${unused.join(", ")}`);

            return output;
        },
        configureServer(server) {
            // The data is no longer imported by the page, so tell the browser to reload when it changes.
            server.watcher.on("change", (file) => {
                if (file === DATA || file.startsWith(resolve(import.meta.dirname, "src/render"))) {
                    server.ws.send({ type: "full-reload" });
                }
            });
        }
    };
}

export default defineConfig({
    base: "./",
    plugins: [prerenderCv()]
});
