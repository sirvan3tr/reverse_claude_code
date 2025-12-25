function nS3(A, Q, B) {
    return new A({
        type: "union",
        options: Q,
        ...LB(B)
    })
}

