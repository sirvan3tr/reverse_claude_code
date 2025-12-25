function hvA(A) {
    let Q = X4A(A);
    if (!Q) return !1;
    let {
        pid: B,
        execPath: G
    } = Q;
    if (!EW1(B)) return !1;
    if (!ra5(B, G)) return k(`Lock PID ${B} is running but does not appear to be Claude - treating as stale`), !1;
    let Z = jA();
    try {
        let Y = Z.statSync(A);
        if (Date.now() - Y.mtimeMs > oa5) {
            if (!EW1(B)) return !1
        }
    } catch {}
    return !0
}

