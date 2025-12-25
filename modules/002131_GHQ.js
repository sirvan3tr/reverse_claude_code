var GHQ = U((QHQ) => {
    Object.defineProperty(QHQ, "__esModule", {
        value: !0
    });
    QHQ.toBase64 = void 0;
    var Yg4 = scA(),
        Jg4 = kG(),
        Xg4 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, Jg4.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, Yg4.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    QHQ.toBase64 = Xg4
});
