function XZ0(A, Q) {
    if (N82(A, Q)) return !1;
    let B = zQ();
    if (!B.allowedMcpServers) return !0;
    if (B.allowedMcpServers.length === 0) return !1;
    let G = B.allowedMcpServers.some(w31),
        Z = B.allowedMcpServers.some(q31);
    if (Q) {
        let Y = $82(Q),
            J = w82(Q);
        if (Y)
            if (G) {
                for (let X of B.allowedMcpServers)
                    if (w31(X) && U82(X.serverCommand, Y)) return !0;
                return !1
            } else {
                for (let X of B.allowedMcpServers)
                    if (NWA(X) && X.serverName === A) return !0;
                return !1
            }
        else if (J)
            if (Z) {
                for (let X of B.allowedMcpServers)
                    if (q31(X) && q82(J, X.serverUrl)) return !0;
                return !1
            } else {
                for (let X of B.allowedMcpServers)
                    if (NWA(X) && X.serverName === A) return !0;
                return !1
            }
        else {
            for (let X of B.allowedMcpServers)
                if (NWA(X) && X.serverName === A) return !0;
            return !1
        }
    }
    for (let Y of B.allowedMcpServers)
        if (NWA(Y) && Y.serverName === A) return !0;
    return !1
}

