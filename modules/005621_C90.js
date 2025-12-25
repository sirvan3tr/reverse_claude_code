function C90(A, Q) {
    return new A({
        type: "number",
        checks: [],
        ...LB(Q)
    })
}

