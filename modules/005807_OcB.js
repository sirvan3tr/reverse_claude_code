function OcB(A, Q) {
    return new LcB({
        type: "catch",
        innerType: A,
        catchValue: typeof Q === "function" ? Q : () => Q
    })
}

