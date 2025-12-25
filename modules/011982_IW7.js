function IW7(A, Q) {
    let B = A;
    for (let [G, Z] of Object.entries(Q)) B = B.replace(new RegExp(`\\{\\{${G}\\}\\}`, "g"), Z);
    return B
}
