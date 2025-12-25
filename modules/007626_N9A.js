function N9A(A, Q, B) {
    return {
        r: Math.round(A.r + (Q.r - A.r) * B),
        g: Math.round(A.g + (Q.g - A.g) * B),
        b: Math.round(A.b + (Q.b - A.b) * B)
    }
}

