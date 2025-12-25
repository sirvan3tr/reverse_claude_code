async function v29(A) {
    if (nQ7()) return k("[lspRecommendation] Recommendations are disabled"), [];
    let Q = dQ7(A).toLowerCase();
    if (!Q) return k("[lspRecommendation] No file extension found"), [];
    k(`[lspRecommendation] Looking for LSP plugins for ${Q}`);
    let B = await iQ7(),
        Z = b1().lspRecommendationNeverPlugins ?? [],
        Y = [];
    for (let [X, I] of B) {
        if (!I.extensions.has(Q)) continue;
        if (Z.includes(X)) {
            k(`[lspRecommendation] Skipping ${X} (in never suggest list)`);
            continue
        }
        if (Vz(X)) {
            k(`[lspRecommendation] Skipping ${X} (already installed)`);
            continue
        }
        Y.push({
            info: I,
            pluginId: X
        })
    }
    let J = [];
    for (let {
            info: X,
            pluginId: I
        }
        of Y)
        if (await P29(X.command)) J.push({
            info: X,
            pluginId: I
        }), k(`[lspRecommendation] Binary '${X.command}' found for ${I}`);
        else k(`[lspRecommendation] Skipping ${I} (binary '${X.command}' not found)`);
    return J.sort((X, I) => {
        if (X.info.isOfficial && !I.info.isOfficial) return -1;
        if (!X.info.isOfficial && I.info.isOfficial) return 1;
        return 0
    }), J.map(({
        info: X,
        pluginId: I
    }) => ({
        pluginId: I,
        pluginName: X.entry.name,
        marketplaceName: X.marketplaceName,
        description: X.entry.description,
        isOfficial: X.isOfficial,
        extensions: Array.from(X.extensions),
        command: X.command
    }))
}

