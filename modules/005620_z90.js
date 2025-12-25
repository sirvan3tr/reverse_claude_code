function z90(A, Q) {
    return new A({
        type: "string",
        format: "duration",
        check: "string_format",
        ...LB(Q)
    })
}

