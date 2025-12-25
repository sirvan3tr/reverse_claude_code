function Ix3(A, Q, B) {
    return new A({
        type: "catch",
        innerType: Q,
        catchValue: typeof B === "function" ? B : () => B
    })
}

