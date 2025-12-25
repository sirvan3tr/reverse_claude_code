function m55(A, Q, B, G, Z) {
    let {
        type: Y,
        i: J,
        wordDiff: X,
        matchedLine: I,
        originalCode: W
    } = A;
    if (!X || !I) return null;
    let K = Y === "remove" ? W : I.originalCode,
        V = Y === "remove" ? I.originalCode : W,
        H = u55(K, V),
        D = K.length + V.length;
    if (H.filter((j) => j.added || j.removed).reduce((j, P) => j + P.value.length, 0) / D > f55 || G) return null;
    let z = Y === "add" ? "+" : "-",
        $ = z.length,
        L = Math.max(1, Q - B - 1 - $),
        N = [],
        M = [],
        R = 0;
    if (H.forEach((j, P) => {
            let b = !1,
                S;
            if (Y === "add") {
                if (j.added) b = !0, S = "diffAddedWord";
                else if (!j.removed) b = !0
            } else if (Y === "remove") {
                if (j.removed) b = !0, S = "diffRemovedWord";
                else if (!j.added) b = !0
            }
            if (!b) return;
            Zv(j.value, L, "wrap").split(`
`).forEach((s, c) => {
                if (!s) return;
                if (c > 0 || R + s.length > L) {
                    if (M.length > 0) N.push({
                        content: [...M],
                        contentWidth: R
                    }), M = [], R = 0
                }
                M.push(vF.createElement(C, {
                    key: `part-${P}-${c}`,
                    backgroundColor: S
                }, s)), R += s.length
            })
        }), M.length > 0) N.push({
        content: M,
        contentWidth: R
    });
    return N.map(({
        content: j,
        contentWidth: P
    }, b) => {
        let S = `${Y}-${J}-${b}`,
            u = Y === "add" ? G ? "diffAddedDimmed" : "diffAdded" : G ? "diffRemovedDimmed" : "diffRemoved",
            g = b === 0 ? J : void 0,
            s = (g !== void 0 ? g.toString().padStart(B) : " ".repeat(B)) + " ",
            c = s.length + $ + P,
            v = Math.max(0, Q - c);
        return vF.createElement(C, {
            key: S,
            color: Z ? "text" : void 0,
            backgroundColor: u,
            dimColor: G
        }, s, z, j, " ".repeat(v))
    })
}

