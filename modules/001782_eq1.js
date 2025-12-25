var eq1 = U((D9Q) => {
    Object.defineProperty(D9Q, "__esModule", {
        value: !0
    });
    var A84 = xO(),
        Q84 = sq1(),
        K9Q = LE(),
        ACA = Bh();

    function B84(A) {
        ACA.addHandler("fetch", A), ACA.maybeInstrument("fetch", G84)
    }

    function G84() {
        if (!Q84.supportsNativeFetch()) return;
        A84.fill(K9Q.GLOBAL_OBJ, "fetch", function(A) {
            return function(...Q) {
                let {
                    method: B,
                    url: G
                } = H9Q(Q), Z = {
                    args: Q,
                    fetchData: {
                        method: B,
                        url: G
                    },
                    startTimestamp: Date.now()
                };
                return ACA.triggerHandlers("fetch", {
                    ...Z
                }), A.apply(K9Q.GLOBAL_OBJ, Q).then((Y) => {
                    let J = {
                        ...Z,
                        endTimestamp: Date.now(),
                        response: Y
                    };
                    return ACA.triggerHandlers("fetch", J), Y
                }, (Y) => {
                    let J = {
                        ...Z,
                        endTimestamp: Date.now(),
                        error: Y
                    };
                    throw ACA.triggerHandlers("fetch", J), Y
                })
            }
        })
    }

    function tq1(A, Q) {
        return !!A && typeof A === "object" && !!A[Q]
    }

    function V9Q(A) {
        if (typeof A === "string") return A;
        if (!A) return "";
        if (tq1(A, "url")) return A.url;
        if (A.toString) return A.toString();
        return ""
    }

    function H9Q(A) {
        if (A.length === 0) return {
            method: "GET",
            url: ""
        };
        if (A.length === 2) {
            let [B, G] = A;
            return {
                url: V9Q(B),
                method: tq1(G, "method") ? String(G.method).toUpperCase() : "GET"
            }
        }
        let Q = A[0];
        return {
            url: V9Q(Q),
            method: tq1(Q, "method") ? String(Q.method).toUpperCase() : "GET"
        }
    }
    D9Q.addFetchInstrumentationHandler = B84;
    D9Q.parseFetchArgs = H9Q
});
