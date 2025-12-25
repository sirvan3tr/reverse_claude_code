function p91(A, Q) {
    return new A({
        type: "string",
        format: "uuid",
        check: "string_format",
        abort: !1,
        version: "v6",
        ...LB(Q)
    })
}

