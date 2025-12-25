var _xQ = U((tn6) => {
    var RxQ = {},
        Fk1 = {};
    for (let A = 0; A < 256; A++) {
        let Q = A.toString(16).toLowerCase();
        if (Q.length === 1) Q = `0${Q}`;
        RxQ[A] = Q, Fk1[Q] = A
    }

    function rn6(A) {
        if (A.length % 2 !== 0) throw Error("Hex encoded strings must have an even number length");
        let Q = new Uint8Array(A.length / 2);
        for (let B = 0; B < A.length; B += 2) {
            let G = A.slice(B, B + 2).toLowerCase();
            if (G in Fk1) Q[B / 2] = Fk1[G];
            else throw Error(`Cannot decode unrecognized sequence ${G} as hexadecimal`)
        }
        return Q
    }

    function sn6(A) {
        let Q = "";
        for (let B = 0; B < A.byteLength; B++) Q += RxQ[A[B]];
        return Q
    }
    tn6.fromHex = rn6;
    tn6.toHex = sn6
});
