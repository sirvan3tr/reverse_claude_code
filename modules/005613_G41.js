function G41(A, Q) {
    return new A({
        type: "string",
        format: "base64",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

