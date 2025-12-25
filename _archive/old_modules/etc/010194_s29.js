async function s29() {
    let A = zQ(),
        Q = new Map;
    if (A.extraKnownMarketplaces)
        for (let [B, G] of Object.entries(A.extraKnownMarketplaces)) Q.set(B, G);
    return Q
}
