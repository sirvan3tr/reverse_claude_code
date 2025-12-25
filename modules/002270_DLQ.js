var DLQ = U((VLQ) => {
    Object.defineProperty(VLQ, "__esModule", {
        value: !0
    });
    VLQ.fromBase64 = void 0;
    var OZ6 = ES1(),
        MZ6 = /^[A-Za-z0-9+/]*={0,2}$/,
        RZ6 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!MZ6.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, OZ6.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    VLQ.fromBase64 = RZ6
});
