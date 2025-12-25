function ddB(A, Q, B) {
    if (Q.issues.length) A.issues.push(...Q.issues);
    if (B.issues.length) A.issues.push(...B.issues);
    if (WBA(A)) return A;
    let G = UB0(Q.value, B.value);
    if (!G.valid) throw Error(`Unmergable intersection. Error path: ${JSON.stringify(G.mergeErrorPath)}`);
    return A.value = G.data, A
}

