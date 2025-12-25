async function s81(A) {
    let Q = DWA(A),
        B = jA();
    try {
        B.statSync(Q)
    } catch {
        return null
    }
    try {
        let {
            messages: G
        } = await Jm(Q), Z = Array.from(G.values()).filter((W) => W.agentId === A && W.isSidechain);
        if (Z.length === 0) return null;
        let Y = new Set(Z.map((W) => W.parentUuid)),
            J = Z.filter((W) => !Y.has(W.uuid)).sort((W, K) => new Date(K.timestamp).getTime() - new Date(W.timestamp).getTime())[0];
        if (!J) return null;
        return VWA(G, J).filter((W) => W.agentId === A).map(({
            isSidechain: W,
            parentUuid: K,
            ...V
        }) => V)
    } catch {
        return null
    }
}

