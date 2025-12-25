var ES1 = U((qZ6) => {
    var $Z6 = KLQ(),
        FS1 = LA("buffer"),
        UZ6 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!$Z6.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return FS1.Buffer.from(A, Q, B)
        },
        wZ6 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? FS1.Buffer.from(A, Q) : FS1.Buffer.from(A)
        };
    qZ6.fromArrayBuffer = UZ6;
    qZ6.fromString = wZ6
});
