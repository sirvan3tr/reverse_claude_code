function F90(A, Q) {
    return new A({
        type: "string",
        format: "date",
        check: "string_format",
        ...LB(Q)
    })
}

