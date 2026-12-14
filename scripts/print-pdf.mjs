// Prints the built page (dist/index.html) to dist/raimon-espasa-bou-cv.pdf with headless Chrome,
// using the site's own print stylesheet. Runs after `vite build`, locally and in CI.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve } from "node:path";

const PDF_NAME = "raimon-espasa-bou-cv.pdf";

const dist = resolve(import.meta.dirname, "../dist");
const output = join(dist, PDF_NAME);

const chrome = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium"
].find(path => path && existsSync(path));

if (!existsSync(join(dist, "index.html"))) throw new Error("print-pdf: dist/index.html not found, run vite build first");
if (!chrome) throw new Error("print-pdf: Google Chrome not found, set CHROME_PATH");

// Served over HTTP, not file://: Chrome refuses the build's crossorigin stylesheet from a file URL.
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".ico": "image/x-icon" };
const server = createServer((req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://localhost").pathname)).replace(/^(\.\.[/\\])+/, "");
    const file = join(dist, path.endsWith("/") ? `${path}index.html` : path);
    if (!file.startsWith(dist) || !existsSync(file)) {
        res.writeHead(404).end();
        return;
    }
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" }).end(readFileSync(file));
});
await new Promise(done => server.listen(0, "127.0.0.1", done));
const url = `http://127.0.0.1:${server.address().port}/`;

rmSync(output, { force: true }); // a leftover PDF must never pass for a fresh one
const profile = mkdtempSync(join(tmpdir(), "print-pdf-"));
const { code, stderr } = await new Promise((done) => {
    let stderr = "";
    const child = spawn(chrome, [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--no-first-run",
        `--user-data-dir=${profile}`,
        "--no-pdf-header-footer",
        "--virtual-time-budget=3000",
        `--print-to-pdf=${output}`,
        url
    ]);
    // Never let a stuck Chrome hang the build (or CI) forever.
    const timer = setTimeout(() => { stderr += "\nprint-pdf: Chrome timed out after 60s"; child.kill("SIGKILL"); }, 60_000);
    child.stderr.on("data", chunk => { stderr += chunk; });
    child.on("close", code => { clearTimeout(timer); done({ code, stderr }); });
});
server.close();
rmSync(profile, { recursive: true, force: true });

const pdf = existsSync(output) ? readFileSync(output) : null;
if (code !== 0 || !pdf || pdf.subarray(0, 5).toString() !== "%PDF-") {
    throw new Error(`print-pdf: Chrome did not produce a PDF\n${stderr}`);
}

const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
console.log(`print-pdf: dist/${PDF_NAME} (${pages} pages, ${Math.round(pdf.length / 1024)} kB)`);
