function rS3(A, Q, B, G) {
    return new A({
        type: "record",
        keyType: Q,
        valueType: B,
        ...LB(G)
    })
}

