function n_A(A, Q) {
    return new EB0({
        check: "mime_type",
        mime: A,
        ...LB(Q)
    })
}

