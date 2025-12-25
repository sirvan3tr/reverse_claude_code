function g_A(A, Q) {
    return new A({
        type: "string",
        format: "guid",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

