function Yx3(A, Q, B) {
    return new A({
        type: "default",
        innerType: Q,
        get defaultValue() {
            return typeof B === "function" ? B() : B
        }
    })
}

