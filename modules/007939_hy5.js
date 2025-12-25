function hy5(A) {
    let Q = "";
    for (let B = 0; B < A.length; B++) {
        if (!fy5.has(A[B])) Q += "\\";
        Q += A[B]
    }
    return Q
}

