var zxQ = U((jn6) => {
    var ExQ = {},
        Hk1 = {};
    for (let A = 0; A < 256; A++) {
        let Q = A.toString(16).toLowerCase();
        if (Q.length === 1) Q = `0${Q}`;
        ExQ[A] = Q, Hk1[Q] = A
    }

    function Rn6(A) {
        if (A.length % 2 !== 0) throw Error("Hex encoded strings must have an even number length");
        let Q = new Uint8Array(A.length / 2);
        for (let B = 0; B < A.length; B += 2) {
            let G = A.slice(B, B + 2).toLowerCase();
            if (G in Hk1) Q[B / 2] = Hk1[G];
            else throw Error(`Cannot decode unrecognized sequence ${G} as hexadecimal`)
        }
        return Q
    }

    function _n6(A) {
        let Q = "";
        for (let B = 0; B < A.byteLength; B++) Q += ExQ[A[B]];
        return Q
    }
    jn6.fromHex = Rn6;
    jn6.toHex = _n6
});
