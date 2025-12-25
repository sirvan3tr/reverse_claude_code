var iK9 = U((sX7) => {
    function oX7(A, Q) {
        if (Math.abs(A.length - Q.length) > 3) return Math.max(A.length, Q.length);
        let B = [];
        for (let G = 0; G <= A.length; G++) B[G] = [G];
        for (let G = 0; G <= Q.length; G++) B[0][G] = G;
        for (let G = 1; G <= Q.length; G++)
            for (let Z = 1; Z <= A.length; Z++) {
                let Y = 1;
                if (A[Z - 1] === Q[G - 1]) Y = 0;
                else Y = 1;
                if (B[Z][G] = Math.min(B[Z - 1][G] + 1, B[Z][G - 1] + 1, B[Z - 1][G - 1] + Y), Z > 1 && G > 1 && A[Z - 1] === Q[G - 2] && A[Z - 2] === Q[G - 1]) B[Z][G] = Math.min(B[Z][G], B[Z - 2][G - 2] + 1)
            }
        return B[A.length][Q.length]
    }

    function rX7(A, Q) {
        if (!Q || Q.length === 0) return "";
        Q = Array.from(new Set(Q));
        let B = A.startsWith("--");
        if (B) A = A.slice(2), Q = Q.map((J) => J.slice(2));
        let G = [],
            Z = 3,
            Y = 0.4;
        if (Q.forEach((J) => {
                if (J.length <= 1) return;
                let X = oX7(A, J),
                    I = Math.max(A.length, J.length);
                if ((I - X) / I > Y) {
                    if (X < Z) Z = X, G = [J];
                    else if (X === Z) G.push(J)
                }
            }), G.sort((J, X) => J.localeCompare(X)), B) G = G.map((J) => `--${J}`);
        if (G.length > 1) return `
(Did you mean one of ${G.join(", ")}?)`;
        if (G.length === 1) return `
(Did you mean ${G[0]}?)`;
        return ""
    }
    sX7.suggestSimilar = rX7
});
