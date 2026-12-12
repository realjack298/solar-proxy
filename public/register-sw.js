if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/uv/sw.js", {
            scope: __uv$config.prefix,
        }).catch(err => console.error("SW Registration Failed:", err));
    });
}
