var ixQ = U((cxQ) => {
    Object.defineProperty(cxQ, "__esModule", {
        value: !0
    });
    cxQ.fromBase64 = void 0;
    var Ho6 = _k1(),
        Do6 = /^[A-Za-z0-9+/]*={0,2}$/,
        Fo6 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!Do6.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, Ho6.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    cxQ.fromBase64 = Fo6
});
