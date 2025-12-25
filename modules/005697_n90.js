function n90(A, Q, B) {
    return new A({
        type: "custom",
        check: "custom",
        fn: Q,
        ...LB(B)
    })
}

