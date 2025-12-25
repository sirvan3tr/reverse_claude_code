function cO0() {
    let A = jA(),
        Q = nI9();
    try {
        if (!A.existsSync(Q)) return k("Stats cache does not exist, returning empty cache"), BD1();
        let B = A.readFileSync(Q, {
                encoding: "utf-8"
            }),
            G = JSON.parse(B);
        if (G.version !== GD1) return k(`Stats cache version mismatch (got ${G.version}, expected ${GD1}), returning empty cache`), BD1();
        if (!Array.isArray(G.dailyActivity) || !Array.isArray(G.dailyModelTokens) || typeof G.totalSessions !== "number" || typeof G.totalMessages !== "number") return k("Stats cache has invalid structure, returning empty cache"), BD1();
        return G
    } catch (B) {
        return k(`Failed to load stats cache: ${B instanceof Error?B.message:String(B)}`), BD1()
    }
}

