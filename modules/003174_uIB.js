function uIB(A) {
    for (let Q of A) {
        let B = Q.code.match(gIB);
        if (B) return B[1] || null
    }
    return null
}

