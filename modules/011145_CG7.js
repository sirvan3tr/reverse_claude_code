function CG7(A) {
    let Q = mH1(A),
        B = jA();
    if (!B.existsSync(Q)) B.mkdirSync(Q);
    return Q
}
