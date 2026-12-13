import express from "express";
import { createServer } from "node:http";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
// Make sure this matches what you actually have in package.json
import wispPkg from "wisp-server-node";
const { server: wisp } = wispPkg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = createServer(app);

// 1. Serve static files using an ABSOLUTE path
app.use(express.static(join(__dirname, '../public')));

// 2. Fallback to index.html (using absolute path to fix the res.sendFile crash)
app.use((req, res) => {
    res.sendFile(join(__dirname, '../public/index.html'));
});

// 3. Attach the Wisp server to handle the proxy traffic
server.on("upgrade", (req, socket, head) => {
    if (req.url.endsWith("/wisp/")) {
        wisp.routeRequest(req, socket, head);
    } else {
        socket.end();
    }
});

// 4. CRITICAL: Listen on 0.0.0.0 so Fly.io can see it
server.listen(8080, "0.0.0.0", () => {
    console.log("Server listening on 0.0.0.0:8080");
});
