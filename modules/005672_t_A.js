function t_A(A, Q, B) {
    return new A({
        type: "array",
        element: Q,
        ...LB(B)
    })
}

