function D90(A, Q) {
    return new A({
        type: "string",
        format: "datetime",
        check: "string_format",
        offset: !1,
        local: !1,
        precision: null,
        ...LB(Q)
    })
}

