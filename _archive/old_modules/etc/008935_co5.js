function co5(A) {
    let Q = {};
    for (let B = 0, G = A.length; B < G; B += 1) {
        let Z = A.charAt(B);
        Q[Z] = (Q[Z] || 0) | 1 << G - B - 1
    }
    return Q
}
