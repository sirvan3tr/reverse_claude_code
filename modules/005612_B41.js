function B41(A, Q) {
    return new A({
        type: "string",
        format: "cidrv6",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

