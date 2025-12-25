var iMB = U(($K3) => {
    var lMB = d01(),
        r01 = c01();
    $K3.convert = (A, Q, {
        context: B = "The provided value"
    } = {}) => {
        if (typeof Q !== "function") throw new A.TypeError(B + " is not a function");

        function G(...Z) {
            let Y = r01.tryWrapperForImpl(this),
                J;
            for (let X = 0; X < Z.length; X++) Z[X] = r01.tryWrapperForImpl(Z[X]);
            return J = Reflect.apply(Q, Y, Z), J = lMB.any(J, {
                context: B,
                globals: A
            }), J
        }
        return G.construct = (...Z) => {
            for (let J = 0; J < Z.length; J++) Z[J] = r01.tryWrapperForImpl(Z[J]);
            let Y = Reflect.construct(Q, Z);
            return Y = lMB.any(Y, {
                context: B,
                globals: A
            }), Y
        }, G[r01.wrapperSymbol] = Q, G.objectReference = Q, G
    }
});
