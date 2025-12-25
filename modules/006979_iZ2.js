function iZ2({
    pattern: A,
    path: Q
}, {
    verbose: B
}) {
    if (!A) return null;
    if (!Q) return `pattern: "${A}"`;
    return `pattern: "${A}", path: "${B?Q:r3(Q)}"`
}

