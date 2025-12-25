async function sxB(A) {
    return function() {
        let Q = A.map((B) => typeof B === "function" ? B() : B).map(m$3);
        return Ve1.from(function() {
            return Ke1(this, arguments, function*() {
                var B, G, Z, Y;
                for (let W of Q) try {
                    for (var J = !0, X = (G = void 0, nxB(W)), I; I = yield r0A(X.next()), B = I.done, !B; J = !0) Y = I.value, J = !1, yield yield r0A(Y)
                } catch (K) {
                    G = {
                        error: K
                    }
                } finally {
                    try {
                        if (!J && !B && (Z = X.return)) yield r0A(Z.call(X))
                    } finally {
                        if (G) throw G.error
                    }
                }
            })
        }())
    }
}
