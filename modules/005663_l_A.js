function l_A(A, Q) {
    return new HB0({
        check: "string_format",
        format: "starts_with",
        ...LB(Q),
        prefix: A
    })
}

