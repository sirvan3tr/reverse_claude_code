function QQ2(A) {
    let Q = A.match(/^git@github\.com:([^/]+\/[^/]+?)(?:\.git)?$/);
    if (Q && Q[1]) return Q[1];
    let B = A.match(/^https?:\/\/github\.com\/([^/]+\/[^/]+?)(?:\.git)?$/);
    if (B && B[1]) return B[1];
    return null
}

