var eSQ = U((sSQ) => {
    Object.defineProperty(sSQ, "__esModule", {
        value: !0
    });
    sSQ.convertToBuffer = void 0;
    var Yn6 = rSQ(),
        Jn6 = typeof Buffer < "u" && Buffer.from ? function(A) {
            return Buffer.from(A, "utf8")
        } : Yn6.fromUtf8;

    function Xn6(A) {
        if (A instanceof Uint8Array) return A;
        if (typeof A === "string") return Jn6(A);
        if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
        return new Uint8Array(A)
    }
    sSQ.convertToBuffer = Xn6
});
