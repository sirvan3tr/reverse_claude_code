function nIB(A, Q) {
    if (Q.rows !== A.rows || Q.columns !== A.columns) return "resize";
    let G = Q.outputHeight >= Q.rows,
        Z = A.outputHeight >= A.rows;
    if (G || Z) return "offscreen";
    return
}
