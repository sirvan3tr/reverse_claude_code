var MUB = U((LUB) => {
    Object.defineProperty(LUB, "__esModule", {
        value: !0
    });
    LUB.fromBase64 = void 0;
    var d33 = da1(),
        p33 = /^[A-Za-z0-9+/]*={0,2}$/,
        c33 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!p33.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, d33.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    LUB.fromBase64 = c33
});
