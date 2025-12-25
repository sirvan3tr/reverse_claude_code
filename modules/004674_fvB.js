function fvB(A) {
    if (!A) return A;
    let Q = A.toLowerCase();
    if (lZ.endsWith(Q, "?")) Q = Q.slice(0, -1);
    else if (lZ.endsWith(Q, "?/")) Q = Q.slice(0, -2);
    if (!lZ.endsWith(Q, "/")) Q += "/";
    return Q
}

