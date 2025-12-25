function v49(A) {
    let Q = A.length;
    for (let B of A)
        if (B.children && B.children.length > 0) Q += v49(B.children);
    return Q
}

