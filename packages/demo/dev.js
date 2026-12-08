import { mkdirSync, watch } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

const PORT = Number(process.env.PORT) || 3000;
const SRC = join(import.meta.dir, 'src');
// The built CSS comes from the dovetailcss workspace package
const LIB_DIST = join(dirname(Bun.resolveSync('dovetailcss/package.json', import.meta.dir)), 'dist');
mkdirSync(LIB_DIST, { recursive: true });

const reloadSnippet = `<script>new EventSource('/__reload').onmessage=()=>location.reload()</script>`;
const clients = new Set();

// Reload when the demo pages change or the library is rebuilt (the library's own `dev` script does the rebuilding)
let timer;
for (const dir of [SRC, LIB_DIST]) {
  watch(dir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => clients.forEach((send) => send()), 100);
  });
}

Bun.serve({
  port: PORT,
  idleTimeout: 0, // keep the live-reload connection open
  async fetch(req) {
    const url = new URL(req.url).pathname;

    if (url === '/__reload') {
      let send;
      const stream = new ReadableStream({
        start(controller) {
          const enc = new TextEncoder();
          send = () => controller.enqueue(enc.encode('data: reload\n\n'));
          clients.add(send);
          req.signal.addEventListener('abort', () => clients.delete(send));
        },
        cancel() { clients.delete(send); },
      });
      return new Response(stream, {
        headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
      });
    }

    const rel = normalize(url === '/' ? '/index.html' : url).replace(/^(\.\.[/\\])+/, '');
    for (const path of [join(SRC, rel), join(LIB_DIST, rel)]) {
      const file = Bun.file(path);
      if (await file.exists()) {
        if (path.endsWith('.html')) {
          const html = (await file.text()).replace('</body>', reloadSnippet + '</body>');
          return new Response(html, { headers: { 'Content-Type': 'text/html' } });
        }
        return new Response(file);
      }
    }
    return new Response('Not Found', { status: 404 });
  },
});

console.log(`demo at http://localhost:${PORT}`);
