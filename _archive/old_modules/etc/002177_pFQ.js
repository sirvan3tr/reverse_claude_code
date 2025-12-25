var pFQ = U((mFQ) => {
    Object.defineProperty(mFQ, "__esModule", {
        value: !0
    });
    mFQ.toBase64 = void 0;
    var wc4 = Y_1(),
        qc4 = kG(),
        Nc4 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, qc4.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, wc4.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    mFQ.toBase64 = Nc4
});
