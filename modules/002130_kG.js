var kG = U((Qg4) => {
    var eVQ = tVQ(),
        AHQ = (A) => {
            let Q = eVQ.fromString(A, "utf8");
            return new Uint8Array(Q.buffer, Q.byteOffset, Q.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        },
        eh4 = (A) => {
            if (typeof A === "string") return AHQ(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        },
        Ag4 = (A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return eVQ.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        };
    Qg4.fromUtf8 = AHQ;
    Qg4.toUint8Array = eh4;
    Qg4.toUtf8 = Ag4
});
