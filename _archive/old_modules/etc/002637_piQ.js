var piQ = U((miQ) => {
    Object.defineProperty(miQ, "__esModule", {
        value: !0
    });
    miQ.fromBase64 = void 0;
    var OE8 = Zu1(),
        ME8 = /^[A-Za-z0-9+/]*={0,2}$/,
        RE8 = (A) => {
            if (A.length * 3 % 4 !== 0) throw TypeError("Incorrect padding on base64 string.");
            if (!ME8.exec(A)) throw TypeError("Invalid base64 string.");
            let Q = (0, OE8.fromString)(A, "base64");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength)
        };
    miQ.fromBase64 = RE8
});
