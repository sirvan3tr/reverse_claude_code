var kyQ = U((yyQ) => {
    Object.defineProperty(yyQ, "__esModule", {
        value: !0
    });
    yyQ.toBase64 = void 0;
    var hs6 = rk1(),
        gs6 = kG(),
        us6 = (A) => {
            let Q;
            if (typeof A === "string") Q = (0, gs6.fromUtf8)(A);
            else Q = A;
            if (typeof Q !== "object" || typeof Q.byteOffset !== "number" || typeof Q.byteLength !== "number") throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return (0, hs6.fromArrayBuffer)(Q.buffer, Q.byteOffset, Q.byteLength).toString("base64")
        };
    yyQ.toBase64 = us6
});
