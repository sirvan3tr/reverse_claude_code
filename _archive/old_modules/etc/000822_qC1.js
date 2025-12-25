var qC1 = U((Ng0) => {
    Object.defineProperty(Ng0, "__esModule", {
        value: !0
    });
    Ng0.sequenceEqual = void 0;
    var sy9 = L2(),
        ty9 = H9(),
        ey9 = D8();

    function Av9(A, Q) {
        if (Q === void 0) Q = function(B, G) {
            return B === G
        };
        return sy9.operate(function(B, G) {
            var Z = qg0(),
                Y = qg0(),
                J = function(I) {
                    G.next(I), G.complete()
                },
                X = function(I, W) {
                    var K = ty9.createOperatorSubscriber(G, function(V) {
                        var {
                            buffer: H,
                            complete: D
                        } = W;
                        if (H.length === 0) D ? J(!1) : I.buffer.push(V);
                        else !Q(V, H.shift()) && J(!1)
                    }, function() {
                        I.complete = !0;
                        var {
                            complete: V,
                            buffer: H
                        } = W;
                        V && J(H.length === 0), K === null || K === void 0 || K.unsubscribe()
                    });
                    return K
                };
            B.subscribe(X(Z, Y)), ey9.innerFrom(A).subscribe(X(Y, Z))
        })
    }
    Ng0.sequenceEqual = Av9;

    function qg0() {
        return {
            buffer: [],
            complete: !1
        }
    }
});
