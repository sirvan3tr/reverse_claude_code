async function tBA(A, Q, B, G, Z) {
    if (B?.version) return k(`Using manifest version for ${A}: ${B.version}`), B.version;
    if (Z) return k(`Using provided version for ${A}: ${Z}`), Z;
    if (G) {
        let Y = await xA5(G);
        if (Y) {
            let J = Y.substring(0, 12);
            return k(`Using git SHA for ${A}: ${J}`), J
        }
    }
    return k(`No version found for ${A}, using 'unknown'`), "unknown"
}
