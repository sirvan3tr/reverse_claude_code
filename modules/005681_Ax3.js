function Ax3(A, Q, B) {
    return new A({
        type: "enum",
        entries: Q,
        ...LB(B)
    })
}

