import express from "express";
import { createServer } from "node:http";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import wispPkg from "wisp-server-node"; 
const { server: wisp } = wispPkg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = createServer(app);

// ⚡ ADD THIS BLOCK HERE ⚡
app.get('/uv/sw.js', (req, res) => {
    res.setHeader('Service-Worker-Allowed', '/');
    res.sendFile(join(__dirname, '../public/uv/sw.js'));
});
// ⚡ END OF NEW BLOCK ⚡

// Serve static files
app.use(express.static(join(__dirname, '../public')));

// Fallback to index.html
app.use((req, res) => {
    res.sendFile(join(__dirname, '../public/index.html'));
});

// Attach the Wisp server
server.on("upgrade", (req, socket, head) => {
    if (req.url.endsWith("/wisp/")) {
        wisp.routeRequest(req, socket, head);
    } else {
        socket.end();
    }
});

// Listen on 0.0.0.0
server.listen(8080, "0.0.0.0", () => {
    console.log("Server listening on 0.0.0.0:8080");
});
