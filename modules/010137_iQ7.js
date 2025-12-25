async function iQ7() {
    let A = new Map;
    try {
        let Q = await t3();
        for (let B of Object.keys(Q)) try {
            let G = await W$(B),
                Z = cQ7(B);
            for (let Y of G.plugins) {
                if (!Y.lspServers) continue;
                let J = lQ7(Y.lspServers);
                if (!J) continue;
                let X = `${Y.name}@${B}`;
                A.set(X, {
                    entry: Y,
                    marketplaceName: B,
                    extensions: J.extensions,
                    command: J.command,
                    isOfficial: Z
                })
            }
        } catch (G) {
            k(`[lspRecommendation] Failed to load marketplace ${B}: ${G}`)
        }
    } catch (Q) {
        k(`[lspRecommendation] Failed to load marketplaces config: ${Q}`)
    }
    return A
}
