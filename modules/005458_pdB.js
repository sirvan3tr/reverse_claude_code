function pdB(A, Q, B, G, Z, Y, J) {
    if (A.issues.length)
        if (L_A.has(typeof G)) B.issues.push(...zw(G, A.issues));
        else B.issues.push({
            origin: "map",
            code: "invalid_key",
            input: Z,
            inst: Y,
            issues: A.issues.map((X) => sN(X, J, PK()))
        });
    if (Q.issues.length)
        if (L_A.has(typeof G)) B.issues.push(...zw(G, Q.issues));
        else B.issues.push({
            origin: "map",
            code: "invalid_element",
            input: Z,
            inst: Y,
            key: G,
            issues: Q.issues.map((X) => sN(X, J, PK()))
        });
    B.value.set(A.value, Q.value)
}

