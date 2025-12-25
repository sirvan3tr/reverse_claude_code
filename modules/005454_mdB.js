function mdB(A, Q, B, G) {
    for (let Z of A)
        if (Z.issues.length === 0) return Q.value = Z.value, Q;
    return Q.issues.push({
        code: "invalid_union",
        input: Q.value,
        inst: B,
        errors: A.map((Z) => Z.issues.map((Y) => sN(Y, G, PK())))
    }), Q
}

