var zwB = U((BwG, EwB) => {
    var {
        defineProperty: t11,
        getOwnPropertyDescriptor: p53,
        getOwnPropertyNames: c53
    } = Object, l53 = Object.prototype.hasOwnProperty, DwB = (A, Q) => t11(A, "name", {
        value: Q,
        configurable: !0
    }), i53 = (A, Q) => {
        for (var B in Q) t11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, n53 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of c53(Q))
                if (!l53.call(A, Z) && Z !== B) t11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = p53(Q, Z)) || G.enumerable
                })
        }
        return A
    }, a53 = (A) => n53(t11({}, "__esModule", {
        value: !0
    }), A), FwB = {};
    i53(FwB, {
        getSmithyContext: () => o53,
        normalizeProvider: () => r53
    });
    EwB.exports = a53(FwB);
    var HwB = VwB(),
        o53 = DwB((A) => A[HwB.SMITHY_CONTEXT_KEY] || (A[HwB.SMITHY_CONTEXT_KEY] = {}), "getSmithyContext"),
        r53 = DwB((A) => {
            if (typeof A === "function") return A;
            let Q = Promise.resolve(A);
            return () => Q
        }, "normalizeProvider")
});
