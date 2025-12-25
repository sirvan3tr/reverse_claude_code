function Jx3(A, Q, B) {
    return new A({
        type: "nonoptional",
        innerType: Q,
        ...LB(B)
    })
}

