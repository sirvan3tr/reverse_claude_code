function fY0(A, Q) {
    let B = YY2(A, Q);
    if (B && B.severity === "warning") return B.message;
    return null
}

