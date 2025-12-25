var PqQ = U((jqQ) => {
    Object.defineProperty(jqQ, "__esModule", {
        value: !0
    });
    jqQ.fromBase64 = void 0;
    var I36 = mP1(),
        W36 = /^[A-Za-z0-9+/]*={0,2}$/,
        K36 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!W36.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, I36.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    jqQ.fromBase64 = K36
});
