function $Q4(A) {
    return A.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (Q, B, G) => {
        return B.toUpperCase() + G
    })
}

