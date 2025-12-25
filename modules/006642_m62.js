async function m62(A, Q, B, G, Z, Y = {
    isSkillMode: !1
}, J = new Set) {
    let X = q65(A, A, J),
        I = N65(X),
        W = [];
    for (let K of I) {
        let V = w65(K.filePath, K.baseDir, Q),
            H = CPA(V, K, B, G, Z, x51(K.filePath), Y);
        if (H) W.push(H)
    }
    return W
}

