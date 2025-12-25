function VV9(A, Q) {
    if (A.configs?.[Q]) return A.configs[Q];
    let B = A.normalizedNames?.[Q];
    if (B && A.configs?.[B]) return A.configs[B];
    return
}

