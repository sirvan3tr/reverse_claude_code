var $Z9 = U((c57) => {
    var d57 = lN0(),
        kL0 = EL0(),
        CZ9 = zZ9(),
        p57 = yL0();

    function bL0(A, Q, B, G, Z) {
        let Y = [].slice.call(arguments, 1),
            J = Y.length,
            X = typeof Y[J - 1] === "function";
        if (!X && !d57()) throw Error("Callback required as last argument");
        if (X) {
            if (J < 2) throw Error("Too few arguments provided");
            if (J === 2) Z = B, B = Q, Q = G = void 0;
            else if (J === 3)
                if (Q.getContext && typeof Z > "u") Z = G, G = void 0;
                else Z = G, G = B, B = Q, Q = void 0
        } else {
            if (J < 1) throw Error("Too few arguments provided");
            if (J === 1) B = Q, Q = G = void 0;
            else if (J === 2 && !Q.getContext) G = B, B = Q, Q = void 0;
            return new Promise(function(I, W) {
                try {
                    let K = kL0.create(B, G);
                    I(A(K, Q, G))
                } catch (K) {
                    W(K)
                }
            })
        }
        try {
            let I = kL0.create(B, G);
            Z(null, A(I, Q, G))
        } catch (I) {
            Z(I)
        }
    }
    c57.create = kL0.create;
    c57.toCanvas = bL0.bind(null, CZ9.render);
    c57.toDataURL = bL0.bind(null, CZ9.renderToDataURL);
    c57.toString = bL0.bind(null, function(A, Q, B) {
        return p57.render(A, B)
    })
});

