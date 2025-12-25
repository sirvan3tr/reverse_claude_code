var $w1 = "abcdefghijklmnopqrstuvwxyz",
    r0Q = "0123456789",
    s0Q, XQ4 = (A = 16, Q = s0Q.ALPHA_DIGIT) => {
        let B = "",
            {
                length: G
            } = Q,
            Z = new Uint32Array(A);
        JQ4.randomFillSync(Z);
        for (let Y = 0; Y < A; Y++) B += Q[Z[Y] % G];
        return B
    },
    t0Q;
