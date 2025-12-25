async function iy(A, Q) {
    if (YW()) return Q;
    let B = F1A();
    if (!B) return Q;
    await B.initialized;
    let G = B.client.getDynamicConfig(A);
    if (Object.keys(G.value).length === 0) return Q;
    return G.value
}

