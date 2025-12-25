function T9A(A) {
    let Q = zT2(),
        B = Hd() ? Q : EHA(),
        G = Math.max(0, Math.round((B - A) / B * 100)),
        Z = B - Ty5,
        Y = B - Py5,
        J = A >= Z,
        X = A >= Y,
        I = Hd() && A >= Q;
    return {
        percentLeft: G,
        isAboveWarningThreshold: J,
        isAboveErrorThreshold: X,
        isAboveAutoCompactThreshold: I
    }
}

