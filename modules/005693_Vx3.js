function Vx3(A, Q, B) {
    return new A({
        type: "template_literal",
        parts: Q,
        ...LB(B)
    })
}

