function dy2(A, Q) {
    return [...A, Object.entries(Q).map(([B, G]) => `${B}: ${G}`).join(`
`)].filter(Boolean)
}

