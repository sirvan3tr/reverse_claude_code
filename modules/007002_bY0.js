function bY0(A, Q) {
    let B = YY2(A, Q);
    if (B && B.severity === "error") return B.message;
    return null
}

