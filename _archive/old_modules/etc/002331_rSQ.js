var rSQ = U((it7, oSQ) => {
    var {
        defineProperty: pnA,
        getOwnPropertyDescriptor: si6,
        getOwnPropertyNames: ti6
    } = Object, ei6 = Object.prototype.hasOwnProperty, Xk1 = (A, Q) => pnA(A, "name", {
        value: Q,
        configurable: !0
    }), An6 = (A, Q) => {
        for (var B in Q) pnA(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, Qn6 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of ti6(Q))
                if (!ei6.call(A, Z) && Z !== B) pnA(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = si6(Q, Z)) || G.enumerable
                })
        }
        return A
    }, Bn6 = (A) => Qn6(pnA({}, "__esModule", {
        value: !0
    }), A), iSQ = {};
    An6(iSQ, {
        fromUtf8: () => aSQ,
        toUint8Array: () => Gn6,
        toUtf8: () => Zn6
    });
    oSQ.exports = Bn6(iSQ);
    var nSQ = xAA(),
        aSQ = Xk1((A) => {
            let Q = (0, nSQ.fromString)(A, "utf8");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        Gn6 = Xk1((A) => {
            if (typeof A === "string") return aSQ(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        Zn6 = Xk1((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return (0, nSQ.fromArrayBuffer)(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});
