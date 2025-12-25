var bgA = U((z3A) => {
    var Ix9 = z3A && z3A.__values || function(A) {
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
    Object.defineProperty(z3A, "__esModule", {
        value: !0
    });
    z3A.takeLast = void 0;
    var Wx9 = Wj(),
        Kx9 = L2(),
        Vx9 = H9();

    function Hx9(A) {
        return A <= 0 ? function() {
            return Wx9.EMPTY
        } : Kx9.operate(function(Q, B) {
            var G = [];
            Q.subscribe(Vx9.createOperatorSubscriber(B, function(Z) {
                G.push(Z), A < G.length && G.shift()
            }, function() {
                var Z, Y;
                try {
                    for (var J = Ix9(G), X = J.next(); !X.done; X = J.next()) {
                        var I = X.value;
                        B.next(I)
                    }
                } catch (W) {
                    Z = {
                        error: W
                    }
                } finally {
                    try {
                        if (X && !X.done && (Y = J.return)) Y.call(J)
                    } finally {
                        if (Z) throw Z.error
                    }
                }
                B.complete()
            }, void 0, function() {
                G = null
            }))
        })
    }
    z3A.takeLast = Hx9
});
