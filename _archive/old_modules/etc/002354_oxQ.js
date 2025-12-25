var oxQ = U((nxQ) => {
    Object.defineProperty(nxQ, "__esModule", {
        value: !0
    });
    nxQ.toBase64 = void 0;
    var Eo6 = _k1(),
        zo6 = kG(),
        Co6 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, zo6.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, Eo6.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    nxQ.toBase64 = Co6
});
