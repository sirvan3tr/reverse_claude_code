function d91(A, Q) {
    return new A({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        version: "v4",
        ...LB(Q)
    })
}

