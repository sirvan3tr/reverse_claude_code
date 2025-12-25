function xKA(A, Q) {
    let B = new Set(A.get(null) ?? []);
    for (let [G, Z] of A.entries()) {
        if (G === null) continue;
        for (let Y of Z) {
            let J = EX7({
                patternRoot: G,
                pattern: Y,
                rootPath: Q
            });
            if (J) B.add(J)
        }
    }
    return Array.from(B)
}

