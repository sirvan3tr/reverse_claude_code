function yI7(A, Q) {
    if (A.resources?.[Q]) return A.resources[Q];
    let B = A.normalizedNames?.[Q];
    if (B && A.resources?.[B]) return A.resources[B];
    return []
}

