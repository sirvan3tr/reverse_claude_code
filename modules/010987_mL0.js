function mL0({
    before: A,
    match: Q,
    after: B
}, G) {
    return V1.dim(A) + G(Q) + V1.dim(B)
}

