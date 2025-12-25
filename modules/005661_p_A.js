function p_A(A) {
    return new KB0({
        check: "string_format",
        format: "uppercase",
        ...LB(A)
    })
}

