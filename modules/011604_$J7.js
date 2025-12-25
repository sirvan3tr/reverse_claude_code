function $J7(A) {
    return A.sort((Q, B) => {
        let G = cW9[Q.priority] ?? 999,
            Z = cW9[B.priority] ?? 999;
        return G - Z
    })[0]
}
