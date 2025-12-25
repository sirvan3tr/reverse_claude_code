var da1 = U((g33) => {
    var b33 = NUB(),
        ma1 = LA("buffer"),
        f33 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!b33.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return ma1.Buffer.from(A, Q, B)
        },
        h33 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? ma1.Buffer.from(A, Q) : ma1.Buffer.from(A)
        };
    g33.fromArrayBuffer = f33;
    g33.fromString = h33
});
