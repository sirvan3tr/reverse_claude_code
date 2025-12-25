var mC1 = U(($3A) => {
    var Ok9 = $3A && $3A.__values || function(A) {
        var Q = typeof Symbol === "function" && Symbol.iterator,
            B = Q && A[Q],
            G = 0;
        if (B) return B.call(A);
        if (A && typeof A.length === "number") return {
            next: function() {
                if (A && G >= A.length) A = void 0;
                return {
                    value: A && A[G++],
                    done: !A
                }
            }
        };
        throw TypeError(Q ? "Object is not iterable." : "Symbol.iterator is not defined.")
    };
    Object.defineProperty($3A, "__esModule", {
        value: !0
    });
    $3A.windowCount = void 0;
    var wu0 = cD(),
        Mk9 = L2(),
        Rk9 = H9();

    function _k9(A, Q) {
        if (Q === void 0) Q = 0;
        var B = Q > 0 ? Q : A;
        return Mk9.operate(function(G, Z) {
            var Y = [new wu0.Subject],
                J = [],
                X = 0;
            Z.next(Y[0].asObservable()), G.subscribe(Rk9.createOperatorSubscriber(Z, function(I) {
                var W, K;
                try {
                    for (var V = Ok9(Y), H = V.next(); !H.done; H = V.next()) {
                        var D = H.value;
                        D.next(I)
                    }
                } catch (z) {
                    W = {
                        error: z
                    }
                } finally {
                    try {
                        if (H && !H.done && (K = V.return)) K.call(V)
                    } finally {
                        if (W) throw W.error
                    }
                }
                var F = X - A + 1;
                if (F >= 0 && F % B === 0) Y.shift().complete();
                if (++X % B === 0) {
                    var E = new wu0.Subject;
                    Y.push(E), Z.next(E.asObservable())
                }
            }, function() {
                while (Y.length > 0) Y.shift().complete();
                Z.complete()
            }, function(I) {
                while (Y.length > 0) Y.shift().error(I);
                Z.error(I)
            }, function() {
                J = null, Y = null
            }))
        })
    }
    $3A.windowCount = _k9
});
