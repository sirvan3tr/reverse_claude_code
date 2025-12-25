function g23(A, Q) {
    if (!A || !A.permissions) return [];
    let {
        permissions: B
    } = A, G = [];
    for (let Z of f23) {
        let Y = B[Z];
        if (Y)
            for (let J of Y) G.push({
                source: Q,
                ruleBehavior: Z,
                ruleValue: gM(J)
            })
    }
    return G
}

