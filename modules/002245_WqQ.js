var WqQ = U((V86) => {
    var I86 = IqQ(),
        PP1 = LA("buffer"),
        W86 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!I86.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return PP1.Buffer.from(A, Q, B)
        },
        K86 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? PP1.Buffer.from(A, Q) : PP1.Buffer.from(A)
        };
    V86.fromArrayBuffer = W86;
    V86.fromString = K86
});
