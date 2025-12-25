var Y_1 = U((Fc4) => {
    var Vc4 = fFQ(),
        Z_1 = LA("buffer"),
        Hc4 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!Vc4.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return Z_1.Buffer.from(A, Q, B)
        },
        Dc4 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? Z_1.Buffer.from(A, Q) : Z_1.Buffer.from(A)
        };
    Fc4.fromArrayBuffer = Hc4;
    Fc4.fromString = Dc4
});
