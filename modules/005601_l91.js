function l91(A, Q) {
    return new A({
        type: "string",
        format: "url",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

