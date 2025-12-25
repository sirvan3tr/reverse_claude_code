async function eW7(A, Q) {
    let B = vp1(A);
    if (B === 0) return;
    let G = B !== null ? {
            ...Q,
            sample_rate: B
        } : Q,
        Z = [bg1(A, G)];
    if (KD9()) Z.push(qU0(A, G));
    if (VD9()) CR0(A, G);
    bp1(A, G), await Promise.all(Z)
}
