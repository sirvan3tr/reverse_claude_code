var R_Q = U((O_Q) => {
    Object.defineProperty(O_Q, "__esModule", {
        value: !0
    });
    O_Q.toBase64 = void 0;
    var wH6 = Ux1(),
        qH6 = kG(),
        NH6 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, qH6.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, wH6.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    O_Q.toBase64 = NH6
});
