var yqQ = U((SqQ) => {
    Object.defineProperty(SqQ, "__esModule", {
        value: !0
    });
    SqQ.toBase64 = void 0;
    var V36 = mP1(),
        H36 = kG(),
        D36 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, H36.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, V36.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    SqQ.toBase64 = D36
});
