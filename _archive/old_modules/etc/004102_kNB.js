var kNB = U((_wG, vNB) => {
    var {
        defineProperty: C01,
        getOwnPropertyDescriptor: yZ3,
        getOwnPropertyNames: vZ3
    } = Object, kZ3 = Object.prototype.hasOwnProperty, Fo1 = (A, Q) => C01(A, "name", {
        value: Q,
        configurable: !0
    }), bZ3 = (A, Q) => {
        for (var B in Q) C01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, fZ3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of vZ3(Q))
                if (!kZ3.call(A, Z) && Z !== B) C01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = yZ3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, hZ3 = (A) => fZ3(C01({}, "__esModule", {
        value: !0
    }), A), SNB = {};
    bZ3(SNB, {
        fromUtf8: () => yNB,
        toUint8Array: () => gZ3,
        toUtf8: () => uZ3
    });
    vNB.exports = hZ3(SNB);
    var xNB = xAA(),
        yNB = Fo1((A) => {
            let Q = (0, xNB.fromString)(A, "utf8");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        gZ3 = Fo1((A) => {
            if (typeof A === "string") return yNB(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        uZ3 = Fo1((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return (0, xNB.fromArrayBuffer)(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});
