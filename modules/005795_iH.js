function iH(A, Q) {
    let B = Array.isArray(A) ? Object.fromEntries(A.map((G) => [G, G])) : A;
    return new QjA({
        type: "enum",
        entries: B,
        ...mB.normalizeParams(Q)
    })
}

