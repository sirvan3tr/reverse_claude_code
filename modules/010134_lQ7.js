function lQ7(A) {
    if (!A) return null;
    if (typeof A === "string") return k("[lspRecommendation] Skipping string path lspServers (not readable from marketplace)"), null;
    if (Array.isArray(A)) {
        for (let Q of A) {
            if (typeof Q === "string") continue;
            let B = y29(Q);
            if (B) return B
        }
        return null
    }
    return y29(A)
}

