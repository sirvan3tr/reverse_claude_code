var scA = U((hh4) => {
    var kh4 = nVQ(),
        $R1 = LA("buffer"),
        bh4 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!kh4.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return $R1.Buffer.from(A, Q, B)
        },
        fh4 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? $R1.Buffer.from(A, Q) : $R1.Buffer.from(A)
        };
    hh4.fromArrayBuffer = bh4;
    hh4.fromString = fh4
});
