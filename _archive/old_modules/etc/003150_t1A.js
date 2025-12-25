function t1A(A) {
    return Ri(A).reverse().map((Q) => ({
        ...Q,
        code: Q.endCode
    }))
}
