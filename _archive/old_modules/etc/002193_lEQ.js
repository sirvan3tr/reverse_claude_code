var lEQ = U((gn4) => {
    var cEQ = {},
        m_1 = {};
    for (let A = 0; A < 256; A++) {
        let Q = A.toString(16).toLowerCase();
        if (Q.length === 1) Q = `0${Q}`;
        cEQ[A] = Q, m_1[Q] = A
    }

    function fn4(A) {
        if (A.length % 2 !== 0) throw Error("Hex encoded strings must have an even number length");
        let Q = new Uint8Array(A.length / 2);
        for (let B = 0; B < A.length; B += 2) {
            let G = A.slice(B, B + 2).toLowerCase();
            if (G in m_1) Q[B / 2] = m_1[G];
            else throw Error(`Cannot decode unrecognized sequence ${G} as hexadecimal`)
        }
        return Q
    }

    function hn4(A) {
        let Q = "";
        for (let B = 0; B < A.byteLength; B++) Q += cEQ[A[B]];
        return Q
    }
    gn4.fromHex = fn4;
    gn4.toHex = hn4
});
