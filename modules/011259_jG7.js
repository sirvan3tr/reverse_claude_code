function jG7() {
    let A = jA(),
        Q = LX9();
    try {
        if (!A.existsSync(Q)) return k("Install counts cache does not exist"), null;
        let B = A.readFileSync(Q, {
                encoding: "utf-8"
            }),
            G = JSON.parse(B);
        if (typeof G !== "object" || G === null || !("version" in G) || !("fetchedAt" in G) || !("counts" in G)) return k("Install counts cache has invalid structure"), null;
        let Z = G;
        if (Z.version !== TO0) return k(`Install counts cache version mismatch (got ${Z.version}, expected ${TO0})`), null;
        if (typeof Z.fetchedAt !== "string" || !Array.isArray(Z.counts)) return k("Install counts cache has invalid structure"), null;
        let Y = new Date(Z.fetchedAt).getTime();
        if (Number.isNaN(Y)) return k("Install counts cache has invalid fetchedAt timestamp"), null;
        if (!Z.counts.every((I) => typeof I === "object" && I !== null && typeof I.plugin === "string" && typeof I.unique_installs === "number")) return k("Install counts cache has malformed entries"), null;
        if (Date.now() - Y > _G7) return k("Install counts cache is stale (>24h old)"), null;
        return {
            version: Z.version,
            fetchedAt: Z.fetchedAt,
            counts: Z.counts
        }
    } catch (B) {
        return k(`Failed to load install counts cache: ${B instanceof Error?B.message:String(B)}`), null
    }
}

