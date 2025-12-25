function m_A(A, Q) {
    return new IB0({
        check: "string_format",
        format: "regex",
        ...LB(Q),
        pattern: A
    })
}

