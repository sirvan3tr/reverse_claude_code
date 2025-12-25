function c90(A, Q, B, G) {
    let Z = B instanceof $6;
    return new A({
        type: "tuple",
        items: Q,
        rest: Z ? B : null,
        ...LB(Z ? G : B)
    })
}

