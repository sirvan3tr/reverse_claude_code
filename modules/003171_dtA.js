function dtA(A, Q) {
    if (!mtA(A, Q)) return;
    let B = Q.y * A.width + Q.x;
    return A.cells[B]
}

