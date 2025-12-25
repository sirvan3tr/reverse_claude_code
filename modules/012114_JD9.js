function JD9(A) {
    return A.replace(/[A-Z]/g, (Q) => `_${Q.toLowerCase()}`)
}
