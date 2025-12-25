var Oz1 = U((H3A) => {
    var IT9 = H3A && H3A.__values || function(A) {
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
    Object.defineProperty(H3A, "__esModule", {
        value: !0
    });
    H3A.bufferToggle = void 0;
    var WT9 = uq(),
        KT9 = L2(),
        kb0 = D8(),
        Lz1 = H9(),
        bb0 = dD(),
        VT9 = pf();

    function HT9(A, Q) {
        return KT9.operate(function(B, G) {
            var Z = [];
            kb0.innerFrom(A).subscribe(Lz1.createOperatorSubscriber(G, function(Y) {
                var J = [];
                Z.push(J);
                var X = new WT9.Subscription,
                    I = function() {
                        VT9.arrRemove(Z, J), G.next(J), X.unsubscribe()
                    };
                X.add(kb0.innerFrom(Q(Y)).subscribe(Lz1.createOperatorSubscriber(G, I, bb0.noop)))
            }, bb0.noop)), B.subscribe(Lz1.createOperatorSubscriber(G, function(Y) {
                var J, X;
                try {
                    for (var I = IT9(Z), W = I.next(); !W.done; W = I.next()) {
                        var K = W.value;
                        K.push(Y)
                    }
                } catch (V) {
                    J = {
                        error: V
                    }
                } finally {
                    try {
                        if (W && !W.done && (X = I.return)) X.call(I)
                    } finally {
                        if (J) throw J.error
                    }
                }
            }, function() {
                while (Z.length > 0) G.next(Z.shift());
                G.complete()
            }))
        })
    }
    H3A.bufferToggle = HT9
});
