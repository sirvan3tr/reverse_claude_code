var xyQ = U((PyQ) => {
    Object.defineProperty(PyQ, "__esModule", {
        value: !0
    });
    PyQ.fromBase64 = void 0;
    var ks6 = rk1(),
        bs6 = /^[A-Za-z0-9+/]*={0,2}$/,
        fs6 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!bs6.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, ks6.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    PyQ.fromBase64 = fs6
});
