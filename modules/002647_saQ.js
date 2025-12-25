var saQ = U((oaQ) => {
    Object.defineProperty(oaQ, "__esModule", {
        value: !0
    });
    oaQ.fromBase64 = void 0;
    var Yq8 = iu1(),
        Jq8 = /^[A-Za-z0-9+/]*={0,2}$/,
        Xq8 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!Jq8.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, Yq8.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    oaQ.fromBase64 = Xq8
});
