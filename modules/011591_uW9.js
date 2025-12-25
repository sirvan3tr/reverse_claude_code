function uW9(A, Q) {
    let B = new Map;
    for (let Z of A) {
        let Y = `${Z.source}:${Z.ruleBehavior}`;
        if (!B.has(Y)) B.set(Y, []);
        B.get(Y).push(Z.ruleValue)
    }
    let G = [];
    for (let [Z, Y] of B) {
        let [J, X] = Z.split(":");
        G.push({
            type: Q,
            rules: Y,
            behavior: X,
            destination: J
        })
    }
    return G
}

