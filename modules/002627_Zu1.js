var Zu1 = U((qE8) => {
    var $E8 = uiQ(),
        Gu1 = LA("buffer"),
        UE8 = (A, Q = 0, B = A.byteLength - Q) => {
            if (!$E8.isArrayBuffer(A)) throw TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return Gu1.Buffer.from(A, Q, B)
        },
        wE8 = (A, Q) => {
            if (typeof A !== "string") throw TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return Q ? Gu1.Buffer.from(A, Q) : Gu1.Buffer.from(A)
        };
    qE8.fromArrayBuffer = UE8;
    qE8.fromString = wE8
});
