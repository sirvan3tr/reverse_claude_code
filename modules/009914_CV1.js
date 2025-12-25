function CV1(A) {
    return (Q = {}) => {
        let B = Q.width ? String(Q.width) : A.defaultWidth;
        return A.formats[B] || A.formats[A.defaultWidth]
    }
}
