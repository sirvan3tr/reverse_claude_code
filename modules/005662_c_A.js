function c_A(A, Q) {
    return new VB0({
        check: "string_format",
        format: "includes",
        ...LB(Q),
        includes: A
    })
}

