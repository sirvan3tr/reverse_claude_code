function Q41(A, Q) {
    return new A({
        type: "string",
        format: "cidrv4",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

