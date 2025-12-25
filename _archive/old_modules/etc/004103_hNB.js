var hNB = U((bNB) => {
    Object.defineProperty(bNB, "__esModule", {
        value: !0
    });
    bNB.toBase64 = void 0;
    var mZ3 = xAA(),
        dZ3 = kNB(),
        pZ3 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, dZ3.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, mZ3.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    bNB.toBase64 = pZ3
});
