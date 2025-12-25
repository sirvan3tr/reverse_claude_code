function zCB(A, Q, B) {
    let G = pg(A, Q);
    if (!G) return null;
    return CJA(A, Q, {
        comments: [...G.comments, B]
    })
}

