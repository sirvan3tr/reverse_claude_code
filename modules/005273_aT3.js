function aT3(A, Q) {
    let B = A.split(`
`),
        G = [];
    for (let Y of B) {
        let J = R3(Y);
        if (J <= Q) G.push(Y.trimEnd());
        else {
            let X = 0;
            while (X < J) {
                let I = gNA(Y, X, X + Q);
                G.push(I.trimEnd()), X += Q
            }
        }
    }
    let Z = G.length - i00;
    if (Z === 1) return {
        aboveTheFold: G.slice(0, i00 + 1).join(`
`).trimEnd(),
        remainingLines: 0
    };
    return {
        aboveTheFold: G.slice(0, i00).join(`
`).trimEnd(),
        remainingLines: Math.max(0, Z)
    }
}

