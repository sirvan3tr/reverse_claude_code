var xa2 = U((Pa2) => {
    Object.defineProperty(Pa2, "__esModule", {
        value: !0
    });
    Pa2.dispatchAndEmit = void 0;
    var pe5 = Ks(),
        ce5 = WK1(),
        le5 = (A) => (Q) => {
            let B = Q.failedDelivery();
            return B ? A(B.reason, Q) : A(void 0, Q)
        },
        ie5 = async (A, Q, B, G) => {
            try {
                let Z = new ce5.Context(A),
                    Y = await (0, pe5.dispatch)(Z, Q, B, {
                        ...G ? {
                            callback: le5(G)
                        } : {}
                    }),
                    J = Y.failedDelivery();
                if (J) B.emit("error", {
                    code: "delivery_failure",
                    reason: J.reason,
                    ctx: Y
                });
                else B.emit(A.type, Y)
            } catch (Z) {
                B.emit("error", {
                    code: "unknown",
                    reason: Z
                })
            }
        };
    Pa2.dispatchAndEmit = ie5
});
