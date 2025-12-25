function qu(A, Q) {
    Object.entries(Q).forEach(([B, G]) => {
        if (!A.has(B) && G) A.set(B, G)
    })
}

