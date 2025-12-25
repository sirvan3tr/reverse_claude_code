var ZQB = U((BQB) => {
    Object.defineProperty(BQB, "__esModule", {
        value: !0
    });
    BQB.W3CBaggagePropagator = void 0;
    var Ap1 = y9(),
        my8 = sqA(),
        _1A = td1(),
        Qp1 = ed1();
    class QQB {
        inject(A, Q, B) {
            let G = Ap1.propagation.getBaggage(A);
            if (!G || (0, my8.isTracingSuppressed)(A)) return;
            let Z = (0, Qp1.getKeyPairs)(G).filter((J) => {
                    return J.length <= _1A.BAGGAGE_MAX_PER_NAME_VALUE_PAIRS
                }).slice(0, _1A.BAGGAGE_MAX_NAME_VALUE_PAIRS),
                Y = (0, Qp1.serializeKeyPairs)(Z);
            if (Y.length > 0) B.set(Q, _1A.BAGGAGE_HEADER, Y)
        }
        extract(A, Q, B) {
            let G = B.get(Q, _1A.BAGGAGE_HEADER),
                Z = Array.isArray(G) ? G.join(_1A.BAGGAGE_ITEMS_SEPARATOR) : G;
            if (!Z) return A;
            let Y = {};
            if (Z.length === 0) return A;
            if (Z.split(_1A.BAGGAGE_ITEMS_SEPARATOR).forEach((X) => {
                    let I = (0, Qp1.parsePairKeyValue)(X);
                    if (I) {
                        let W = {
                            value: I.value
                        };
                        if (I.metadata) W.metadata = I.metadata;
                        Y[I.key] = W
                    }
                }), Object.entries(Y).length === 0) return A;
            return Ap1.propagation.setBaggage(A, Ap1.propagation.createBaggage(Y))
        }
        fields() {
            return [_1A.BAGGAGE_HEADER]
        }
    }
    BQB.W3CBaggagePropagator = QQB
});
