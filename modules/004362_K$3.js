function K$3(A) {
    if (!A) return 0;
    else if (Buffer.isBuffer(A)) return A.length;
    else if (IMA(A)) return null;
    else if (DxB(A)) return A.byteLength;
    else if (typeof A === "string") return Buffer.from(A).length;
    else return null
}

