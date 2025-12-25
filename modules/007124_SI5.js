function SI5(A) {
    let Q = A,
        B = [];
    for (let [G, Z] of Object.entries(PI5)) {
        let Y = Q;
        if (Q = Q.replaceAll(G, Z), Y !== Q) B.push({
            from: G,
            to: Z
        })
    }
    return {
        result: Q,
        appliedReplacements: B
    }
}

