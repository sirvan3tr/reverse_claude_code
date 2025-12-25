var M7B = U((L7B) => {
    Object.defineProperty(L7B, "__esModule", {
        value: !0
    });
    L7B.merge = void 0;
    var U7B = $7B(),
        zi8 = 20;

    function Ci8(...A) {
        let Q = A.shift(),
            B = new WeakMap;
        while (A.length > 0) Q = q7B(Q, A.shift(), 0, B);
        return Q
    }
    L7B.merge = Ci8;

    function Dp1(A) {
        if (ksA(A)) return A.slice();
        return A
    }

    function q7B(A, Q, B = 0, G) {
        let Z;
        if (B > zi8) return;
        if (B++, vsA(A) || vsA(Q) || N7B(Q)) Z = Dp1(Q);
        else if (ksA(A)) {
            if (Z = A.slice(), ksA(Q))
                for (let Y = 0, J = Q.length; Y < J; Y++) Z.push(Dp1(Q[Y]));
            else if (ANA(Q)) {
                let Y = Object.keys(Q);
                for (let J = 0, X = Y.length; J < X; J++) {
                    let I = Y[J];
                    Z[I] = Dp1(Q[I])
                }
            }
        } else if (ANA(A))
            if (ANA(Q)) {
                if (!$i8(A, Q)) return Q;
                Z = Object.assign({}, A);
                let Y = Object.keys(Q);
                for (let J = 0, X = Y.length; J < X; J++) {
                    let I = Y[J],
                        W = Q[I];
                    if (vsA(W))
                        if (typeof W > "u") delete Z[I];
                        else Z[I] = W;
                    else {
                        let K = Z[I],
                            V = W;
                        if (w7B(A, I, G) || w7B(Q, I, G)) delete Z[I];
                        else {
                            if (ANA(K) && ANA(V)) {
                                let H = G.get(K) || [],
                                    D = G.get(V) || [];
                                H.push({
                                    obj: A,
                                    key: I
                                }), D.push({
                                    obj: Q,
                                    key: I
                                }), G.set(K, H), G.set(V, D)
                            }
                            Z[I] = q7B(Z[I], W, B, G)
                        }
                    }
                }
            } else Z = Q;
        return Z
    }

    function w7B(A, Q, B) {
        let G = B.get(A[Q]) || [];
        for (let Z = 0, Y = G.length; Z < Y; Z++) {
            let J = G[Z];
            if (J.key === Q && J.obj === A) return !0
        }
        return !1
    }

    function ksA(A) {
        return Array.isArray(A)
    }

    function N7B(A) {
        return typeof A === "function"
    }

    function ANA(A) {
        return !vsA(A) && !ksA(A) && !N7B(A) && typeof A === "object"
    }

    function vsA(A) {
        return typeof A === "string" || typeof A === "number" || typeof A === "boolean" || typeof A > "u" || A instanceof Date || A instanceof RegExp || A === null
    }

    function $i8(A, Q) {
        if (!(0, U7B.isPlainObject)(A) || !(0, U7B.isPlainObject)(Q)) return !1;
        return !0
    }
});
