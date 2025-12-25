function i_A(A, Q) {
    return new DB0({
        check: "string_format",
        format: "ends_with",
        ...LB(Q),
        suffix: A
    })
}

