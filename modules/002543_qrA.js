function qrA() {
    let A, Q = xT0();
    if (Q !== void 0) A = Q;
    else {
        let B = zQ() || {};
        A = process.env.ANTHROPIC_MODEL || B.model || void 0
    }
    if (zB() && !UM() && A && wrA(A)) return;
    return A
}

