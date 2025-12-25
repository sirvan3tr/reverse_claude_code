var NwB = U((ZwG, qwB) => {
    var {
        defineProperty: A01,
        getOwnPropertyDescriptor: Y73,
        getOwnPropertyNames: J73
    } = Object, X73 = Object.prototype.hasOwnProperty, UwB = (A, Q) => A01(A, "name", {
        value: Q,
        configurable: !0
    }), I73 = (A, Q) => {
        for (var B in Q) A01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, W73 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of J73(Q))
                if (!X73.call(A, Z) && Z !== B) A01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = Y73(Q, Z)) || G.enumerable
                })
        }
        return A
    }, K73 = (A) => W73(A01({}, "__esModule", {
        value: !0
    }), A), wwB = {};
    I73(wwB, {
        fromArrayBuffer: () => H73,
        fromString: () => D73
    });
    qwB.exports = K73(wwB);
    var V73 = oa1(),
        ra1 = LA("buffer"),
        H73 = UwB((A, Q = 0, B = A.byteLength - Q) => {
            if (!(0, V73.isArrayBuffer)(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return ra1.Buffer.from(A, Q, B)
        }, "fromArrayBuffer"),
        D73 = UwB((A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? ra1.Buffer.from(A, Q) : ra1.Buffer.from(A)
        }, "fromString")
});
