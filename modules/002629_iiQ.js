var iiQ = U((ciQ) => {
    Object.defineProperty(ciQ, "__esModule", {
        value: !0
    });
    ciQ.toBase64 = void 0;
    var _E8 = Zu1(),
        jE8 = kG(),
        TE8 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, jE8.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, _E8.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    ciQ.toBase64 = TE8
});
