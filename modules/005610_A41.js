function A41(A, Q) {
    return new A({
        type: "string",
        format: "ipv6",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

