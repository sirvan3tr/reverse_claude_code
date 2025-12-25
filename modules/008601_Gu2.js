function Gu2(A, Q, B, G, Z, Y, J) {
    let X = J?.id || `function-hook-${Date.now()}-${Math.random()}`,
        I = {
            type: "function",
            id: X,
            timeout: J?.timeout || 5000,
            callback: Z,
            errorMessage: Y
        };
    return Pi5(A, Q, B, G, I), X
}

