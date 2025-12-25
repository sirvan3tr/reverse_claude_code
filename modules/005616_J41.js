function J41(A, Q) {
    return new A({
        type: "string",
        format: "jwt",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

