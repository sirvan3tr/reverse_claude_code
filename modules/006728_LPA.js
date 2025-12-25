function LPA(A, Q) {
    if (!A) return {};
    let B = {};
    for (let [G, Z] of Object.entries(A)) B[G] = {
        ...Z,
        scope: Q
    };
    return B
}

