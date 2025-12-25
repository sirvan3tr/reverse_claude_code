function wF(A, Q, B, G) {
    let Z = q4(A);
    if (kQ() === "windows" && Z.includes("\\")) Z = hx(Z);
    let Y = xK9(Q, B, G);
    for (let [J, X] of Y.entries()) {
        let I = Array.from(X.keys()).map((H) => {
                let D = H;
                if (J === o$ && H.startsWith(o$)) D = H.slice(1);
                if (D.endsWith("/**")) D = D.slice(0, -3);
                return D
            }),
            W = _K9.default().add(I),
            K = jK9(J ?? t1(), Z ?? t1());
        if (K.startsWith(`..${o$}`)) continue;
        if (!K) continue;
        let V = W.test(K);
        if (V.ignored && V.rule) {
            let H = V.rule.pattern,
                D = H + "/**";
            if (X.has(D)) return X.get(D) ?? null;
            if (J === o$ && !H.startsWith(o$)) {
                H = o$ + H;
                let F = H + "/**";
                if (X.has(F)) return X.get(F) ?? null
            }
            return X.get(H) ?? null
        }
    }
    return null
}

