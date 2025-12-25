function k93(A, Q) {
    if (!E8) return Q;
    let B = hA1.getViolationsForCommand(A);
    if (B.length === 0) return Q;
    let G = Q;
    G += Xn1 + "<sandbox_violations>" + Xn1;
    for (let Z of B) G += Z.line + Xn1;
    return G += "</sandbox_violations>", G
}

