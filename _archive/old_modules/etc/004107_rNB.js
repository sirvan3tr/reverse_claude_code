var rNB = U((hwG, oNB) => {
    var {
        defineProperty: w01,
        getOwnPropertyDescriptor: AY3,
        getOwnPropertyNames: QY3
    } = Object, BY3 = Object.prototype.hasOwnProperty, Uo1 = (A, Q) => w01(A, "name", {
        value: Q,
        configurable: !0
    }), GY3 = (A, Q) => {
        for (var B in Q) w01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, ZY3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of QY3(Q))
                if (!BY3.call(A, Z) && Z !== B) w01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = AY3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, YY3 = (A) => ZY3(w01({}, "__esModule", {
        value: !0
    }), A), iNB = {};
    GY3(iNB, {
        fromUtf8: () => aNB,
        toUint8Array: () => JY3,
        toUtf8: () => XY3
    });
    oNB.exports = YY3(iNB);
    var nNB = xAA(),
        aNB = Uo1((A) => {
            let Q = (0, nNB.fromString)(A, "utf8");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        JY3 = Uo1((A) => {
            if (typeof A === "string") return aNB(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        XY3 = Uo1((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return (0, nNB.fromArrayBuffer)(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});
