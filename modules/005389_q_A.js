function q_A(A) {
    return {
        get value() {
            {
                let B = A();
                return Object.defineProperty(this, "value", {
                    value: B
                }), B
            }
            throw Error("cached value already set")
        }
    }
}

