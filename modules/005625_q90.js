function q90(A, Q) {
    return new A({
        type: "number",
        check: "number_format",
        abort: !1,
        format: "float64",
        ...LB(Q)
    })
}

