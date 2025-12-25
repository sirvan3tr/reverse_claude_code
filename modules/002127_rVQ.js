var rVQ = U((aVQ) => {
    Object.defineProperty(aVQ, "__esModule", {
        value: !0
    });
    aVQ.fromBase64 = void 0;
    var mh4 = scA(),
        dh4 = /^[A-Za-z0-9+/]*={0,2}$/,
        ph4 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!dh4.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, mh4.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    aVQ.fromBase64 = ph4
});
