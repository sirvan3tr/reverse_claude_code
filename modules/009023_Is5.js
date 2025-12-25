function Is5(A) {
    for (let Q = A.length - 1; Q >= 0; Q--)
        if (typeof A[Q] === "string") return {
            token: A[Q],
            index: Q
        };
    return null
}

