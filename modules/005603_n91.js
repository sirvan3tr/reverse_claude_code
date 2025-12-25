function n91(A, Q) {
    return new A({
        type: "string",
        format: "nanoid",
        check: "string_format",
        abort: !1,
        ...LB(Q)
    })
}

