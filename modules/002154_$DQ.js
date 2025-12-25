var $DQ = U((Nm4) => {
    var CDQ = {},
        gR1 = {};
    for (let A = 0; A < 256; A++) {
        let Q = A.toString(16).toLowerCase();
        if (Q.length === 1) Q = `0${Q}`;
        CDQ[A] = Q, gR1[Q] = A
    }

    function wm4(A) {
        if (A.length % 2 !== 0) throw Error("Hex encoded strings must have an even number length");
        let Q = new Uint8Array(A.length / 2);
        for (let B = 0; B < A.length; B += 2) {
            let G = A.slice(B, B + 2).toLowerCase();
            if (G in gR1) Q[B / 2] = gR1[G];
            else throw Error(`Cannot decode unrecognized sequence ${G} as hexadecimal`)
        }
        return Q
    }

    function qm4(A) {
        let Q = "";
        for (let B = 0; B < A.byteLength; B++) Q += CDQ[A[B]];
        return Q
    }
    Nm4.fromHex = wm4;
    Nm4.toHex = qm4
});
