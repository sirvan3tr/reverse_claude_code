function LbA(A) {
    return A < 1000 ? `${A}` : `${(A/1000).toFixed(1)}k`
}

