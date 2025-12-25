function T60(A, Q) {
    let B = eC(A, Q);
    if (!B.success) throw B.error;
    return B.data
}
