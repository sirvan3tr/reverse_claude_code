function Q72(A, Q) {
    let B = jA(),
        G = zKA(Q);
    try {
        let Z = B.existsSync(A),
            Y = B.existsSync(G);
        if (Z !== Y) return !0;
        else if (!Z) return !1;
        let J = B.statSync(A),
            X = B.statSync(G);
        if (J.mode !== X.mode || J.size !== X.size) return !0;
        if (J.mtimeMs < X.mtimeMs) return !1;
        let I = B.readFileSync(A, {
                encoding: "utf-8"
            }),
            W = B.readFileSync(G, {
                encoding: "utf-8"
            });
        return I !== W
    } catch {
        return !0
    }
}

