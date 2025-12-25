function bl1(A, Q) {
    let B = A[Q];
    if (!B) return null;
    if (B.colon && B.subparams.length >= 1) {
        if (B.subparams[0] === 5 && B.subparams.length >= 2) return {
            index: B.subparams[1]
        };
        if (B.subparams[0] === 2 && B.subparams.length >= 4) {
            let Z = B.subparams.length >= 5 ? 1 : 0;
            return {
                r: B.subparams[1 + Z],
                g: B.subparams[2 + Z],
                b: B.subparams[3 + Z]
            }
        }
    }
    let G = A[Q + 1];
    if (!G) return null;
    if (G.value === 5 && A[Q + 2]?.value !== null && A[Q + 2]?.value !== void 0) return {
        index: A[Q + 2].value
    };
    if (G.value === 2) {
        let Z = A[Q + 2]?.value,
            Y = A[Q + 3]?.value,
            J = A[Q + 4]?.value;
        if (Z !== null && Z !== void 0 && Y !== null && Y !== void 0 && J !== null && J !== void 0) return {
            r: Z,
            g: Y,
            b: J
        }
    }
    return null
}

