function nYB(A, Q = 0, B = {}) {
    if (typeof B !== "object") B = {};
    let {
        signal: G,
        leading: Z = !1,
        trailing: Y = !0,
        maxWait: J
    } = B, X = Array(2);
    if (Z) X[0] = "leading";
    if (Y) X[1] = "trailing";
    let I = void 0,
        W = null,
        K = lYB(function(...D) {
            I = A.apply(this, D), W = null
        }, Q, {
            signal: G,
            edges: X
        }),
        V = function(...D) {
            if (J != null) {
                if (W === null) W = Date.now();
                else if (Date.now() - W >= J) return I = A.apply(this, D), W = Date.now(), K.cancel(), K.schedule(), I
            }
            return K.apply(this, D), I
        },
        H = () => {
            return K.flush(), I
        };
    return V.cancel = K.cancel, V.flush = H, V
}
