function mu(A, Q) {
    return new P91({
        check: "greater_than",
        ...LB(Q),
        value: A,
        inclusive: !1
    })
}

