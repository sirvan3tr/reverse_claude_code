function bQ1(A) {
    let Q = new Set,
        B = typeof process < "u" && process.env && process.env[A.logLevelEnvVarName] || void 0,
        G, Z = WXA(A.namespace);
    Z.log = (...K) => {
        WXA.log(...K)
    };

    function Y(K) {
        if (K && !oSB(K)) throw Error(`Unknown log level '${K}'. Acceptable values: ${Ot1.join(",")}`);
        G = K;
        let V = [];
        for (let H of Q)
            if (J(H)) V.push(H.namespace);
        WXA.enable(V.join(","))
    }
    if (B)
        if (oSB(B)) Y(B);
        else console.error(`${A.logLevelEnvVarName} set to unknown log level '${B}'; logging is not enabled. Acceptable values: ${Ot1.join(", ")}.`);

    function J(K) {
        return Boolean(G && nSB[K.level] <= nSB[G])
    }

    function X(K, V) {
        let H = Object.assign(K.extend(V), {
            level: V
        });
        if (aSB(K, H), J(H)) {
            let D = WXA.disable();
            WXA.enable(D + "," + H.namespace)
        }
        return Q.add(H), H
    }

    function I() {
        return G
    }

    function W(K) {
        let V = Z.extend(K);
        return aSB(Z, V), {
            error: X(V, "error"),
            warning: X(V, "warning"),
            info: X(V, "info"),
            verbose: X(V, "verbose")
        }
    }
    return {
        setLogLevel: Y,
        getLogLevel: I,
        createClientLogger: W,
        logger: Z
    }
}

