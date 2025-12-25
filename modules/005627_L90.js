function L90(A, Q) {
    return new A({
        type: "number",
        check: "number_format",
        abort: !1,
        format: "uint32",
        ...LB(Q)
    })
}

