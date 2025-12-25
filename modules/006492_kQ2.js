function kQ2(A, Q, B) {
    if (!B) B = Q, Q = {};
    if (typeof B != "function") H$(7);
    var G = [],
        Z = function() {
            for (var z = 0; z < G.length; ++z) G[z]()
        },
        Y = {},
        J = function(z, $) {
            wQ2(function() {
                B(z, $)
            })
        };
    wQ2(function() {
        J = B
    });
    var X = A.length - 22;
    for (; EP(A, X) != 101010256; --X)
        if (!X || A.length - X > 65558) return J(H$(13, 0, 1), null), Z;
    var I = zk(A, X + 8);
    if (I) {
        var W = I,
            K = EP(A, X + 16),
            V = K == 4294967295 || W == 65535;
        if (V) {
            var H = EP(A, X - 12);
            if (V = EP(A, H) == 101075792, V) W = I = EP(A, H + 32), K = EP(A, H + 48)
        }
        var D = Q && Q.filter,
            F = function(z) {
                var $ = H15(A, K, V),
                    L = $[0],
                    N = $[1],
                    M = $[2],
                    R = $[3],
                    j = $[4],
                    P = $[5],
                    b = V15(A, P);
                K = j;
                var S = function(g, s) {
                    if (g) Z(), J(g, null);
                    else {
                        if (s) Y[R] = s;
                        if (!--I) J(null, Y)
                    }
                };
                if (!D || D({
                        name: R,
                        size: N,
                        originalSize: M,
                        compression: L
                    }))
                    if (!L) S(null, v31(A, b, b + N));
                    else if (L == 8) {
                    var u = A.subarray(b, b + N);
                    if (M < 524288 || N > 0.8 * M) try {
                        S(null, V70(u, {
                            out: new D$(M)
                        }))
                    } catch (g) {
                        S(g, null)
                    } else G.push(X15(u, {
                        size: M
                    }, S))
                } else S(H$(14, "unknown compression type " + L, 1), null);
                else S(null, null)
            };
        for (var E = 0; E < W; ++E) F(E)
    } else J(null, {});
    return Z
}
