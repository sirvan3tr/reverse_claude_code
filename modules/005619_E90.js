function E90(A, Q) {
    return new A({
        type: "string",
        format: "time",
        check: "string_format",
        precision: null,
        ...LB(Q)
    })
}

