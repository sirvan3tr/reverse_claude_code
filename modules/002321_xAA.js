var xAA = U((lt7, lSQ) => {
    var {
        defineProperty: dnA,
        getOwnPropertyDescriptor: di6,
        getOwnPropertyNames: pi6
    } = Object, ci6 = Object.prototype.hasOwnProperty, pSQ = (A, Q) => dnA(A, "name", {
        value: Q,
        configurable: !0
    }), li6 = (A, Q) => {
        for (var B in Q) dnA(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, ii6 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of pi6(Q))
                if (!ci6.call(A, Z) && Z !== B) dnA(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = di6(Q, Z)) || G.enumerable
                })
        }
        return A
    }, ni6 = (A) => ii6(dnA({}, "__esModule", {
        value: !0
    }), A), cSQ = {};
    li6(cSQ, {
        fromArrayBuffer: () => oi6,
        fromString: () => ri6
    });
    lSQ.exports = ni6(cSQ);
    var ai6 = dSQ(),
        Jk1 = LA("buffer"),
        oi6 = pSQ((A, Q = 0, B = A.byteLength - Q) => {
            if (!(0, ai6.isArrayBuffer)(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return Jk1.Buffer.from(A, Q, B)
        }, "fromArrayBuffer"),
        ri6 = pSQ((A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? Jk1.Buffer.from(A, Q) : Jk1.Buffer.from(A)
        }, "fromString")
});
