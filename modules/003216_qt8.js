var qt8 = (A, Q) => {
        let B = [],
            G = A - Q,
            Z = A + Q;
        for (let Y = G; Y <= Z; Y++) B.push(Y);
        return B
    },
    Nt8 = (A, Q, B = {}) => {
        var G;
        if (typeof A !== "string") throw TypeError("Source code is missing.");
        if (!Q || Q < 1) throw TypeError("Line number must start from `1`.");
        let Z = KWB(A).split(/\r?\n/);
        if (Q > Z.length) return;
        return qt8(Q, (G = B.around) !== null && G !== void 0 ? G : 3).filter((Y) => Z[Y - 1] !== void 0).map((Y) => ({
            line: Y,
            value: Z[Y - 1]
        }))
    },
    HWB;
