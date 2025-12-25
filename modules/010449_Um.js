function Um(A, Q = "Custom item") {
    let B = A.split(`
`);
    for (let G of B) {
        let Z = G.trim();
        if (Z) {
            let J = Z.match(/^#+\s+(.+)$/)?.[1] ?? Z;
            return J.length > 100 ? J.substring(0, 97) + "..." : J
        }
    }
    return Q
}

