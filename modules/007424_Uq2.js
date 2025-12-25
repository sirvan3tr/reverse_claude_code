var Uq2 = U((Cq2) => {
    Object.defineProperty(Cq2, "__esModule", {
        value: !0
    });
    Cq2.createServiceClientConstructor = void 0;
    var E_5 = RxA();

    function z_5(A, Q) {
        let B = {
            export: {
                path: A,
                requestStream: !1,
                responseStream: !1,
                requestSerialize: (G) => {
                    return G
                },
                requestDeserialize: (G) => {
                    return G
                },
                responseSerialize: (G) => {
                    return G
                },
                responseDeserialize: (G) => {
                    return G
                }
            }
        };
        return E_5.makeGenericClientConstructor(B, Q)
    }
    Cq2.createServiceClientConstructor = z_5
});
