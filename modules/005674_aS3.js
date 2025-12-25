function aS3(A, Q, B, G) {
    return new A({
        type: "union",
        options: B,
        discriminator: Q,
        ...LB(G)
    })
}

