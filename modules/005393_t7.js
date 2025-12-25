function t7(A, Q, B) {
    Object.defineProperty(A, Q, {
        get() {
            {
                let Z = B();
                return A[Q] = Z, Z
            }
            throw Error("cached value already set")
        },
        set(Z) {
            Object.defineProperty(A, Q, {
                value: Z
            })
        },
        configurable: !0
    })
}

