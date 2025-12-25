function Z41(A, Q) {
    return new A({
        type: "string",
        format: "base64url",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

