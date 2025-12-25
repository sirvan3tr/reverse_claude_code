function ho2(A, Q) {
    if (A.existsSync(Q)) return;
    let B = jA7(Q);
    if (B !== Q) ho2(A, B);
    A.mkdirSync(Q)
}

