function wcB(A, Q) {
    return new UcB({
        type: "prefault",
        innerType: A,
        get defaultValue() {
            return typeof Q === "function" ? Q() : Q
        }
    })
}

