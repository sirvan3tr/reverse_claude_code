var PNB = U((jNB) => {
    Object.defineProperty(jNB, "__esModule", {
        value: !0
    });
    jNB.fromBase64 = void 0;
    var PZ3 = xAA(),
        SZ3 = /^[A-Za-z0-9+/]*={0,2}$/,
        xZ3 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!SZ3.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, PZ3.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    jNB.fromBase64 = xZ3
});
