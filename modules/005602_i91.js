function i91(A, Q) {
    return new A({
        type: "string",
        format: "emoji",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

