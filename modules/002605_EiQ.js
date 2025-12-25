function EiQ(A, Q) {
    let B = F1A();
    if (!B) return Q;
    let G = B.client.getDynamicConfig(A);
    if (!G || Object.keys(G.value).length === 0) return Q;
    return G.value
}

