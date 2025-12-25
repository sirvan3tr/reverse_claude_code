function lSB(A) {
    let Q = Object.assign(B, {
        enabled: Lt1(A),
        destroy: cC3,
        log: cSB.log,
        namespace: A,
        extend: lC3
    });

    function B(...G) {
        if (!Q.enabled) return;
        if (G.length > 0) G[0] = `${A} ${G[0]}`;
        Q.log(...G)
    }
    return kQ1.push(Q), Q
}

