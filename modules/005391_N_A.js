function N_A(A) {
    let Q = A.startsWith("^") ? 1 : 0,
        B = A.endsWith("$") ? A.length - 1 : A.length;
    return A.slice(Q, B)
}

