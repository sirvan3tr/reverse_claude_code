function o91(A, Q) {
    return new A({
        type: "string",
        format: "cuid2",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

