var iu1 = U((Bq8) => {
    var ew8 = aaQ(),
        lu1 = LA("buffer"),
        Aq8 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!ew8.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return lu1.Buffer.from(A, Q, B)
        },
        Qq8 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? lu1.Buffer.from(A, Q) : lu1.Buffer.from(A)
        };
    Bq8.fromArrayBuffer = Aq8;
    Bq8.fromString = Qq8
});
