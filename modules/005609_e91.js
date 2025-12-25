function e91(A, Q) {
    return new A({
        type: "string",
        format: "ipv4",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

