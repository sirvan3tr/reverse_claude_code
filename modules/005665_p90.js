function p90(A, Q, B) {
    return new FB0({
        check: "property",
        property: A,
        schema: Q,
        ...LB(B)
    })
}

