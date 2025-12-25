function gs5(A, Q) {
    if (A === Q) return !0;
    if (!A || !Q) return !1;
    return A.filesCount === Q.filesCount && A.linesAdded === Q.linesAdded && A.linesRemoved === Q.linesRemoved
}

