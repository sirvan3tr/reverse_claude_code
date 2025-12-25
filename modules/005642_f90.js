function f90(A, Q) {
    return new A({
        type: "date",
        coerce: !0,
        ...LB(Q)
    })
}

