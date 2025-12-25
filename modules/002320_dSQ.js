var dSQ = U((ct7, mSQ) => {
    var {
        defineProperty: mnA,
        getOwnPropertyDescriptor: vi6,
        getOwnPropertyNames: ki6
    } = Object, bi6 = Object.prototype.hasOwnProperty, fi6 = (A, Q) => mnA(A, "name", {
        value: Q,
        configurable: !0
    }), hi6 = (A, Q) => {
        for (var B in Q) mnA(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, gi6 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of ki6(Q))
                if (!bi6.call(A, Z) && Z !== B) mnA(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = vi6(Q, Z)) || G.enumerable
                })
        }
        return A
    }, ui6 = (A) => gi6(mnA({}, "__esModule", {
        value: !0
    }), A), uSQ = {};
    hi6(uSQ, {
        isArrayBuffer: () => mi6
    });
    mSQ.exports = ui6(uSQ);
    var mi6 = fi6((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});
