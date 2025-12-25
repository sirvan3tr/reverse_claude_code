function x12(A) {
    if (Object.keys(A).length === 0) return null;
    return Object.entries(A).map(([Q, B]) => `${Q}: ${JSON.stringify(B)}`).join(", ")
}

