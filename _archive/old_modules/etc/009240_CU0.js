var CU0 = U((Fa2) => {
    Object.defineProperty(Fa2, "__esModule", {
        value: !0
    });
    Fa2.detectRuntime = void 0;
    var Se5 = () => {
        if (typeof process === "object" && process && typeof process.env === "object" && process.env && typeof process.version === "string") return "node";
        if (typeof window === "object") return "browser";
        if (typeof WebSocketPair < "u") return "cloudflare-worker";
        if (typeof EdgeRuntime === "string") return "vercel-edge";
        if (typeof WorkerGlobalScope < "u" && typeof importScripts === "function") return "web-worker";
        return "unknown"
    };
    Fa2.detectRuntime = Se5
});
