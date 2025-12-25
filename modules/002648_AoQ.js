var AoQ = U((taQ) => {
    Object.defineProperty(taQ, "__esModule", {
        value: !0
    });
    taQ.toBase64 = void 0;
    var Iq8 = iu1(),
        Wq8 = kG(),
        Kq8 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, Wq8.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, Iq8.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    taQ.toBase64 = Kq8
});
