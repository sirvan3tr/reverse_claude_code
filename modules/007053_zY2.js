function zY2(A) {
    if (A < 1000) return `~${A}`;
    return `~${(A/1000).toFixed(1)}k`
}
