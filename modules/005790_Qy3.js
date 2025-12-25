function Qy3(A, Q, B) {
    let G = Q instanceof $6,
        Z = G ? B : Q;
    return new VcB({
        type: "tuple",
        items: A,
        rest: G ? Q : null,
        ...mB.normalizeParams(Z)
    })
}

