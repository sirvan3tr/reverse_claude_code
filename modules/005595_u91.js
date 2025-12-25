function u91(A, Q) {
    return new A({
        type: "string",
        format: "email",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

