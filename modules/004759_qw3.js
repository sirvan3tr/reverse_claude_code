function qw3(A, Q) {
    Object.entries(Q).forEach(([B, G]) => {
        if (G) A.set(B, G)
    })
}
