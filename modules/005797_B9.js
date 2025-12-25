function B9(A, Q) {
    return new FcB({
        type: "literal",
        values: Array.isArray(A) ? A : [A],
        ...mB.normalizeParams(Q)
    })
}

