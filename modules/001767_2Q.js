var _2Q = U((R2Q) => {
    Object.defineProperty(R2Q, "__esModule", {
        value: !0
    });
    var Pq1 = SO(),
        P94 = szA();

    function S94(A, Q, B = 250, G, Z, Y, J) {
        if (!Y.exception || !Y.exception.values || !J || !Pq1.isInstanceOf(J.originalException, Error)) return;
        let X = Y.exception.values.length > 0 ? Y.exception.values[Y.exception.values.length - 1] : void 0;
        if (X) Y.exception.values = x94(Sq1(A, Q, Z, J.originalException, G, Y.exception.values, X, 0), B)
    }

    function Sq1(A, Q, B, G, Z, Y, J, X) {
        if (Y.length >= B + 1) return Y;
        let I = [...Y];
        if (Pq1.isInstanceOf(G[Z], Error)) {
            O2Q(J, X);
            let W = A(Q, G[Z]),
                K = I.length;
            M2Q(W, Z, K, X), I = Sq1(A, Q, B, G[Z], Z, [W, ...I], W, K)
        }
        if (Array.isArray(G.errors)) G.errors.forEach((W, K) => {
            if (Pq1.isInstanceOf(W, Error)) {
                O2Q(J, X);
                let V = A(Q, W),
                    H = I.length;
                M2Q(V, `errors[${K}]`, H, X), I = Sq1(A, Q, B, W, Z, [V, ...I], V, H)
            }
        });
        return I
    }

    function O2Q(A, Q) {
        A.mechanism = A.mechanism || {
            type: "generic",
            handled: !0
        }, A.mechanism = {
            ...A.mechanism,
            ...A.type === "AggregateError" && {
                is_exception_group: !0
            },
            exception_id: Q
        }
    }

    function M2Q(A, Q, B, G) {
        A.mechanism = A.mechanism || {
            type: "generic",
            handled: !0
        }, A.mechanism = {
            ...A.mechanism,
            type: "chained",
            source: Q,
            exception_id: B,
            parent_id: G
        }
    }

    function x94(A, Q) {
        return A.map((B) => {
            if (B.value) B.value = P94.truncate(B.value, Q);
            return B
        })
    }
    R2Q.applyAggregateErrorsToEvent = S94
});
