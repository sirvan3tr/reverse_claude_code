function uH(A) {
    let Q = A.logger,
        B = A.logLevel ?? "off";
    if (!Q) return V63;
    let G = _zB.get(Q);
    if (G && G[0] === B) return G[1];
    let Z = {
        error: tA1("error", Q, B),
        warn: tA1("warn", Q, B),
        info: tA1("info", Q, B),
        debug: tA1("debug", Q, B)
    };
    return _zB.set(Q, [B, Z]), Z
}
