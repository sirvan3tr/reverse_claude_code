function $cB(A, Q) {
    return new CcB({
        type: "default",
        innerType: A,
        get defaultValue() {
            return typeof Q === "function" ? Q() : Q
        }
    })
}

