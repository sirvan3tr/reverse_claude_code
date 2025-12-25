var Ux1 = U((FH6) => {
    var VH6 = w_Q(),
        $x1 = LA("buffer"),
        HH6 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!VH6.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return $x1.Buffer.from(A, Q, B)
        },
        DH6 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? $x1.Buffer.from(A, Q) : $x1.Buffer.from(A)
        };
    FH6.fromArrayBuffer = HH6;
    FH6.fromString = DH6
});
