var b$B = U((v$B) => {
    Object.defineProperty(v$B, "__esModule", {
        value: !0
    });
    v$B.convertToBuffer = void 0;
    var k83 = ba1(),
        b83 = typeof Buffer < "u" && Buffer.from ? function(A) {
            return Buffer.from(A, "utf8")
        } : k83.fromUtf8;

    function f83(A) {
        if (A instanceof Uint8Array) return A;
        if (typeof A === "string") return b83(A);
        if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
        return new Uint8Array(A)
    }
    v$B.convertToBuffer = f83
});
