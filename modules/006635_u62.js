async function u62(A, Q = []) {
    if (!A.enabled) return;
    let B = A.mcpServers || await F65(A, Q);
    if (!B) return;
    let G = {};
    for (let [Z, Y] of Object.entries(B)) G[Z] = C65(Y, A.path, void 0, Q);
    return E65(G, A.name)
}
