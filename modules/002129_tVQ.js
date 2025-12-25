var tVQ = U((rh4) => {
    var nh4 = sVQ(),
        UR1 = LA("buffer"),
        ah4 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!nh4.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return UR1.Buffer.from(A, Q, B)
        },
        oh4 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? UR1.Buffer.from(A, Q) : UR1.Buffer.from(A)
        };
    rh4.fromArrayBuffer = ah4;
    rh4.fromString = oh4
});
