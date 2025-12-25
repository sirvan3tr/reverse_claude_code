var _k1 = U((Wo6) => {
    var Jo6 = pxQ(),
        Rk1 = LA("buffer"),
        Xo6 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!Jo6.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return Rk1.Buffer.from(A, Q, B)
        },
        Io6 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? Rk1.Buffer.from(A, Q) : Rk1.Buffer.from(A)
        };
    Wo6.fromArrayBuffer = Xo6;
    Wo6.fromString = Io6
});
