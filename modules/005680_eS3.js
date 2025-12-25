function eS3(A, Q, B) {
    let G = Array.isArray(Q) ? Object.fromEntries(Q.map((Z) => [Z, Z])) : Q;
    return new A({
        type: "enum",
        entries: G,
        ...LB(B)
    })
}

