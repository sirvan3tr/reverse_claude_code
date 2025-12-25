function j90(A, Q) {
    return new A({
        type: "bigint",
        check: "bigint_format",
        abort: !1,
        format: "int64",
        ...LB(Q)
    })
}

