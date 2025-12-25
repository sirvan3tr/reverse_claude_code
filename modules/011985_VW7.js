function VW7(A) {
    let Q = A.match(WW7);
    if (!Q || !Q[1]) return null;
    let B = Q[1].trim(),
        G = Q.index + Q[0].length,
        Y = A.slice(G).match(/^\s*\n(?:\s*\n)?(.+?)(?:\n|$)/);
    if (Y && Y[1]) {
        let X = Y[1].match(KW7);
        if (X && X[1]) {
            let I = X[1].trim();
            return {
                title: B,
                instructions: I
            }
        }
    }
    return {
        title: B
    }
}

