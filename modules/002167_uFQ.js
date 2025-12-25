var uFQ = U((hFQ) => {
    Object.defineProperty(hFQ, "__esModule", {
        value: !0
    });
    hFQ.fromBase64 = void 0;
    var Cc4 = Y_1(),
        $c4 = /^[A-Za-z0-9+/]*={0,2}$/,
        Uc4 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!$c4.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, Cc4.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    hFQ.fromBase64 = Uc4
});
