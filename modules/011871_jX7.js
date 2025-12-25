function jX7() {
    if (vM0) return {
        settings: {},
        errors: []
    };
    vM0 = !0;
    try {
        let A = {},
            Q = [],
            B = new Set,
            G = new Set;
        for (let Y of H0A()) {
            if (Y === "policySettings") {
                let K = gB("policySettings");
                if (K) A = IgA(A, K, kK9);
                continue
            }
            let J = PC(Y);
            if (!J) continue;
            let X = UfA(J);
            if (G.has(X)) continue;
            G.add(X);
            let {
                settings: I,
                errors: W
            } = kM0(J);
            for (let K of W) {
                let V = `${K.file}:${K.path}:${K.message}`;
                if (!B.has(V)) B.add(V), Q.push(K)
            }
            if (I) A = IgA(A, I, kK9)
        }
        let Z = ["user", "project", "local"];
        return Q.push(...Z.flatMap((Y) => $W(Y).errors)), {
            settings: A,
            errors: Q
        }
    } finally {
        vM0 = !1
    }
}

