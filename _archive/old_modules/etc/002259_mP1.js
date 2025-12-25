var mP1 = U((Y36) => {
    var B36 = _qQ(),
        uP1 = LA("buffer"),
        G36 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!B36.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return uP1.Buffer.from(A, Q, B)
        },
        Z36 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? uP1.Buffer.from(A, Q) : uP1.Buffer.from(A)
        };
    Y36.fromArrayBuffer = G36;
    Y36.fromString = Z36
});
