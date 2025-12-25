function T90(A, Q) {
    return new A({
        type: "bigint",
        check: "bigint_format",
        abort: !1,
        format: "uint64",
        ...LB(Q)
    })
}

