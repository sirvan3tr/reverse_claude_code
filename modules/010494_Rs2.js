function Rs2(A, Q) {
    let B = xkA(A);
    if (!B) return new Set;
    return Q.siblingToolUseIDs.get(B) ?? new Set
}

