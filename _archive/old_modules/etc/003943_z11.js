function z11(A, Q, B, G) {
    let Z = pg(A, Q),
        Y = pg(A, B);
    if (!Z || !Y) return !1;
    let J = Z[G];
    if (!J.includes(B)) CJA(A, Q, {
        [G]: [...J, B]
    });
    if (G === "references") {
        if (!Y.references.includes(Q)) CJA(A, B, {
            references: [...Y.references, Q]
        })
    } else if (!Y.blockedBy.includes(Q)) CJA(A, B, {
        blockedBy: [...Y.blockedBy, Q]
    });
    return !0
}
