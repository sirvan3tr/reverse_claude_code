function CI5(A, Q) {
    if (A.indexOf(Q[1]) === -1) return -1;
    let B = 0;
    for (let G = 0; G < A.length; G++)
        if (A[G] === "\\") G++;
        else if (A[G] === Q[0]) B++;
    else if (A[G] === Q[1]) {
        if (B--, B < 0) return G
    }
    return -1
}

