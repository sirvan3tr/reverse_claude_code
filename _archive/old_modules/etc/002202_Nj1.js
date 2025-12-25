var Nj1 = U((Pr4) => {
    var _r4 = ozQ(),
        qj1 = LA("buffer"),
        jr4 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!_r4.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return qj1.Buffer.from(A, Q, B)
        },
        Tr4 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? qj1.Buffer.from(A, Q) : qj1.Buffer.from(A)
        };
    Pr4.fromArrayBuffer = jr4;
    Pr4.fromString = Tr4
});
