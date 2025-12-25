var rk1 = U((xs6) => {
    var Ts6 = TyQ(),
        ok1 = LA("buffer"),
        Ps6 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!Ts6.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return ok1.Buffer.from(A, Q, B)
        },
        Ss6 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? ok1.Buffer.from(A, Q) : ok1.Buffer.from(A)
        };
    xs6.fromArrayBuffer = Ps6;
    xs6.fromString = Ss6
});
