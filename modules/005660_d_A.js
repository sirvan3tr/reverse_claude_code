function d_A(A) {
    return new WB0({
        check: "string_format",
        format: "lowercase",
        ...LB(A)
    })
}

