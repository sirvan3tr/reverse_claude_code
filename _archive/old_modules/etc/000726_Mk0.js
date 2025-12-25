var Mk0 = U((Lk0) => {
    Object.defineProperty(Lk0, "__esModule", {
        value: !0
    });
    Lk0.connectable = void 0;
    var J_9 = cD(),
        X_9 = JZ(),
        I_9 = lEA(),
        W_9 = {
            connector: function() {
                return new J_9.Subject
            },
            resetOnDisconnect: !0
        };

    function K_9(A, Q) {
        if (Q === void 0) Q = W_9;
        var B = null,
            G = Q.connector,
            Z = Q.resetOnDisconnect,
            Y = Z === void 0 ? !0 : Z,
            J = G(),
            X = new X_9.Observable(function(I) {
                return J.subscribe(I)
            });
        return X.connect = function() {
            if (!B || B.closed) {
                if (B = I_9.defer(function() {
                        return A
                    }).subscribe(J), Y) B.add(function() {
                    return J = G()
                })
            }
            return B
        }, X
    }
    Lk0.connectable = K_9
});
