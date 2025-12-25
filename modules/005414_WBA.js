function WBA(A, Q = 0) {
    for (let B = Q; B < A.issues.length; B++)
        if (A.issues[B]?.continue !== !0) return !0;
    return !1
}

