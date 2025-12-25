function d55(A, Q, B, G, Z) {
    let Y = Math.max(1, Math.floor(B)),
        J = h55(A),
        X = g55(J),
        I = p55(X, Q),
        W = Math.max(...I.map(({
            i: V
        }) => V), 0),
        K = Math.max(W.toString().length + 1, 0);
    return I.flatMap((V) => {
        let {
            type: H,
            code: D,
            i: F,
            wordDiff: E,
            matchedLine: z
        } = V;
        if (E && z) {
            let R = m55(V, Y, K, G, Z);
            if (R !== null) return R
        }
        let $ = 2,
            L = Math.max(1, Y - K - 1 - $);
        return Zv(D, L, "wrap").split(`
`).map((R, j) => {
            let P = `${H}-${F}-${j}`,
                b = j === 0 ? F : void 0,
                S = (b !== void 0 ? b.toString().padStart(K) : " ".repeat(K)) + " ",
                u = H === "add" ? "+" : H === "remove" ? "-" : " ",
                g = S.length + 1 + R.length,
                s = Math.max(0, Y - g);
            switch (H) {
                case "add":
                    return vF.createElement(C, {
                        key: P,
                        color: Z ? "text" : void 0,
                        backgroundColor: G ? "diffAddedDimmed" : "diffAdded",
                        dimColor: G
                    }, S, u, R, " ".repeat(s));
                case "remove":
                    return vF.createElement(C, {
                        key: P,
                        color: Z ? "text" : void 0,
                        backgroundColor: G ? "diffRemovedDimmed" : "diffRemoved",
                        dimColor: G
                    }, S, u, R, " ".repeat(s));
                case "nochange":
                    return vF.createElement(C, {
                        key: P,
                        color: Z ? "text" : void 0,
                        dimColor: G
                    }, vF.createElement(C, {
                        dimColor: !0
                    }, S), u, R, " ".repeat(s))
            }
        })
    })
}

