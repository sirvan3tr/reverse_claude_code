var L_Q = U((q_Q) => {
    Object.defineProperty(q_Q, "__esModule", {
        value: !0
    });
    q_Q.fromBase64 = void 0;
    var CH6 = Ux1(),
        $H6 = /^[A-Za-z0-9+/]*={0,2}$/,
        UH6 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!$H6.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, CH6.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    q_Q.fromBase64 = UH6
});
