function VOB(A) {
    let Q = A.logger,
        B = A.logLevel ?? "off";
    if (!Q) return NX3;
    let G = KOB.get(Q);
    if (G && G[0] === B) return G[1];
    let Z = {
        error: x01("error", Q, B),
        warn: x01("warn", Q, B),
        info: x01("info", Q, B),
        debug: x01("debug", Q, B)
    };
    return KOB.set(Q, [B, Z]), Z
}
