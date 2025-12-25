function r91(A, Q) {
    return new A({
        type: "string",
        format: "ulid",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

