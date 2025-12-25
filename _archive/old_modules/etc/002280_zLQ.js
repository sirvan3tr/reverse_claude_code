var zLQ = U((FLQ) => {
    Object.defineProperty(FLQ, "__esModule", {
        value: !0
    });
    FLQ.toBase64 = void 0;
    var _Z6 = ES1(),
        jZ6 = kG(),
        TZ6 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, jZ6.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, _Z6.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    FLQ.toBase64 = TZ6
});
