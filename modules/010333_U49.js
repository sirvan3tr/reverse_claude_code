function U49(A, Q) {
    if (!A || A.length === 0) return "No call hierarchy item found at this position";
    if (A.length === 1) return `Call hierarchy item: ${D49(A[0],Q)}`;
    let B = [`Found ${A.length} call hierarchy items:`];
    for (let G of A) B.push(`  ${D49(G,Q)}`);
    return B.join(`
`)
}

