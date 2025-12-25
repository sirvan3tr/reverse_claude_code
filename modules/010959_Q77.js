function Q77(A, Q, B) {
    if (!B.cb) return new Promise(function(G, Z) {
        try {
            let Y = fL0.create(Q, B.opts);
            return A(Y, B.opts, function(J, X) {
                return J ? Z(J) : G(X)
            })
        } catch (Y) {
            Z(Y)
        }
    });
    try {
        let G = fL0.create(Q, B.opts);
        return A(G, B.opts, B.cb)
    } catch (G) {
        B.cb(G)
    }
}
