function FQ4(A, Q, B) {
    if (o1.isString(A)) try {
        return (Q || JSON.parse)(A), o1.trim(A)
    } catch (G) {
        if (G.name !== "SyntaxError") throw G
    }
    return (B || JSON.stringify)(A)
}
