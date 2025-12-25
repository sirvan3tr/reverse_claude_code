function js2(A, Q, B) {
    let G = B.inProgressHookCounts.get(A)?.get(Q) ?? 0,
        Z = B.resolvedHookCounts.get(A)?.get(Q) ?? 0;
    return G > Z
}

