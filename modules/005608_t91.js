function t91(A, Q) {
    return new A({
        type: "string",
        format: "ksuid",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

