var jUB = U((RUB) => {
    Object.defineProperty(RUB, "__esModule", {
        value: !0
    });
    RUB.toBase64 = void 0;
    var l33 = da1(),
        i33 = kG(),
        n33 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, i33.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, l33.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    RUB.toBase64 = n33
});
