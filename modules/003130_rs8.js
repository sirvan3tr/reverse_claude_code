function rs8(A, Q) {
    let B = A.childNodes[0]?.yogaNode;
    if (B) {
        let G = B.getComputedLeft(),
            Z = B.getComputedTop();
        Q = `
`.repeat(Z) + rc1(Q, G)
    }
    return Q
}

