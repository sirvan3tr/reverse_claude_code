function N82(A, Q) {
    let B = zQ();
    if (!B.deniedMcpServers) return !1;
    for (let G of B.deniedMcpServers)
        if (NWA(G) && G.serverName === A) return !0;
    if (Q) {
        let G = $82(Q);
        if (G) {
            for (let Y of B.deniedMcpServers)
                if (w31(Y) && U82(Y.serverCommand, G)) return !0
        }
        let Z = w82(Q);
        if (Z) {
            for (let Y of B.deniedMcpServers)
                if (q31(Y) && q82(Z, Y.serverUrl)) return !0
        }
    }
    return !1
}

