var BX0 = U((UEZ, RK2) => {
    RK2.exports = LH5;

    function LH5(A, Q) {
        var B = Array(arguments.length - 1),
            G = 0,
            Z = 2,
            Y = !0;
        while (Z < arguments.length) B[G++] = arguments[Z++];
        return new Promise(function(X, I) {
            B[G] = function(K) {
                if (Y)
                    if (Y = !1, K) I(K);
                    else {
                        var V = Array(arguments.length - 1),
                            H = 0;
                        while (H < V.length) V[H++] = arguments[H];
                        X.apply(null, V)
                    }
            };
            try {
                A.apply(Q || null, B)
            } catch (W) {
                if (Y) Y = !1, I(W)
            }
        })
    }
});
