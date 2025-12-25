function EBA(A, Q) {
    return new GB0({
        check: "min_size",
        ...LB(Q),
        minimum: A
    })
}

