import express from "express";
import { createServer } from "node:http";
import wispPkg from "wisp-server-node"; // <-- Fixed import
import { baremuxPath } from "@mercuryworkshop/bare-mux/node";
import { epoxyPath } from "@mercuryworkshop/epoxy-transport";
import { uvPath } from "@titaniumnetwork-dev/ultraviolet";
import path from "node:path";
import { fileURLToPath } from "node:url";

const wisp = wispPkg.server; // <-- Fixed export

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const server = createServer(app);
const PORT = process.env.PORT || 8080;

// 1. Serve your custom Solar UI from the "public" folder
app.use(express.static(path.join(__dirname, "../public")));

// 2. Serve the Ultraviolet engine files
app.use("/uv/", express.static(uvPath));
app.use("/epoxy/", express.static(epoxyPath));
app.use("/baremux/", express.static(baremuxPath));

// 3. Handle WebSocket connections (Wisp)
server.on("upgrade", (req, socket, head) => {
    wisp.routeRequest(req, socket, head);
});

// 4. Start the server
server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port ${PORT}`);
});
