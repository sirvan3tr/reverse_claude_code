function Y41(A, Q) {
    return new A({
        type: "string",
        format: "e164",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

