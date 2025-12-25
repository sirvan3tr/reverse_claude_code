var a_2 = U((n_2, Dr) => {
    (function() {
        var A, Q, B, G, Z, Y, J, X, I;
        ({
            assign: X,
            isFunction: I
        } = Ib()), B = QH0(), G = JH0(), Z = p_2(), J = HJ1(), Y = i_2(), A = MW(), Q = ByA(), n_2.create = function(W, K, V, H) {
            var D, F;
            if (W == null) throw Error("Root element needs a name.");
            if (H = X({}, K, V, H), D = new G(H), F = D.element(W), !H.headless) {
                if (D.declaration(H), H.pubID != null || H.sysID != null) D.dtd(H)
            }
            return F
        }, n_2.begin = function(W, K, V) {
            if (I(W))[K, V] = [W, K], W = {};
            if (K) return new Z(W, K, V);
            else return new G(W)
        }, n_2.stringWriter = function(W) {
            return new J(W)
        }, n_2.streamWriter = function(W, K) {
            return new Y(W, K)
        }, n_2.implementation = new B, n_2.nodeType = A, n_2.writerState = Q
    }).call(n_2)
});
