var tzQ = U((rzQ) => {
    Object.defineProperty(rzQ, "__esModule", {
        value: !0
    });
    rzQ.fromBase64 = void 0;
    var yr4 = Nj1(),
        vr4 = /^[A-Za-z0-9+/]*={0,2}$/,
        kr4 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!vr4.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, yr4.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    rzQ.fromBase64 = kr4
});
