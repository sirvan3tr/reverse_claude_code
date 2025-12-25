function Qx3(A, Q, B) {
    return new A({
        type: "literal",
        values: Array.isArray(Q) ? Q : [Q],
        ...LB(B)
    })
}

