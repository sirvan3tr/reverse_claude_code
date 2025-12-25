function s91(A, Q) {
    return new A({
        type: "string",
        format: "xid",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

