function m91(A, Q) {
    return new A({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

