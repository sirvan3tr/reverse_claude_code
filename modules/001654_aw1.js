var aw1 = O(() => {
    vZ();
    uQQ();
    nQQ();
    ABQ();
    cq();
    nw1 = {
        http: gQQ,
        xhr: iQQ,
        fetch: eQQ
    };
    o1.forEach(nw1, (A, Q) => {
        if (A) {
            try {
                Object.defineProperty(A, "name", {
                    value: Q
                })
            } catch (B) {}
            Object.defineProperty(A, "adapterName", {
                value: Q
            })
        }
    });
    xmA = {
        getAdapter: (A) => {
            A = o1.isArray(A) ? A : [A];
            let {
                length: Q
            } = A, B, G, Z = {};
            for (let Y = 0; Y < Q; Y++) {
                B = A[Y];
                let J;
                if (G = B, !$B4(B)) {
                    if (G = nw1[(J = String(B)).toLowerCase()], G === void 0) throw new Y2(`Unknown adapter '${J}'`)
                }
                if (G) break;
                Z[J || "#" + Y] = G
            }
            if (!G) {
                let Y = Object.entries(Z).map(([X, I]) => `adapter ${X} ` + (I === !1 ? "is not supported by the environment" : "is not available in the build")),
                    J = Q ? Y.length > 1 ? `since :
` + Y.map(QBQ).join(`
`) : " " + QBQ(Y[0]) : "as no adapter specified";
                throw new Y2("There is no suitable adapter to dispatch the request " + J, "ERR_NOT_SUPPORT")
            }
            return G
        },
        adapters: nw1
    }
});

