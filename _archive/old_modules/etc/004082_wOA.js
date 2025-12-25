var wOA = U((YwG, RwB) => {
    var {
        defineProperty: Q01,
        getOwnPropertyDescriptor: F73,
        getOwnPropertyNames: E73
    } = Object, z73 = Object.prototype.hasOwnProperty, sa1 = (A, Q) => Q01(A, "name", {
        value: Q,
        configurable: !0
    }), C73 = (A, Q) => {
        for (var B in Q) Q01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, $73 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of E73(Q))
                if (!z73.call(A, Z) && Z !== B) Q01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = F73(Q, Z)) || G.enumerable
                })
        }
        return A
    }, U73 = (A) => $73(Q01({}, "__esModule", {
        value: !0
    }), A), LwB = {};
    C73(LwB, {
        fromUtf8: () => MwB,
        toUint8Array: () => w73,
        toUtf8: () => q73
    });
    RwB.exports = U73(LwB);
    var OwB = NwB(),
        MwB = sa1((A) => {
            let Q = (0, OwB.fromString)(A, "utf8");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        w73 = sa1((A) => {
            if (typeof A === "string") return MwB(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        q73 = sa1((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return (0, OwB.fromArrayBuffer)(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});
