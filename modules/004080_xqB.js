var xqB = U((PqB) => {
    Object.defineProperty(PqB, "__esModule", {
        value: !0
    });
    PqB.convertToBuffer = void 0;
    var $G3 = ba1(),
        UG3 = typeof Buffer < "u" && Buffer.from ? function(A) {
            return Buffer.from(A, "utf8")
        } : $G3.fromUtf8;

    function wG3(A) {
        if (A instanceof Uint8Array) return A;
        if (typeof A === "string") return UG3(A);
        if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
        return new Uint8Array(A)
    }
    PqB.convertToBuffer = wG3
});
