var oa1 = U((GwG, $wB) => {
    var {
        defineProperty: e11,
        getOwnPropertyDescriptor: s53,
        getOwnPropertyNames: t53
    } = Object, e53 = Object.prototype.hasOwnProperty, A73 = (A, Q) => e11(A, "name", {
        value: Q,
        configurable: !0
    }), Q73 = (A, Q) => {
        for (var B in Q) e11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, B73 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of t53(Q))
                if (!e53.call(A, Z) && Z !== B) e11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = s53(Q, Z)) || G.enumerable
                })
        }
        return A
    }, G73 = (A) => B73(e11({}, "__esModule", {
        value: !0
    }), A), CwB = {};
    Q73(CwB, {
        isArrayBuffer: () => Z73
    });
    $wB.exports = G73(CwB);
    var Z73 = A73((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});
