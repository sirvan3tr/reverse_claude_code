function w41(A, Q, B) {
    return new WcB({
        type: "union",
        options: Q,
        discriminator: A,
        ...mB.normalizeParams(B)
    })
}

