function JdB({
    file_path: A,
    offset: Q,
    limit: B
}, {
    verbose: G
}) {
    if (!A) return null;
    if (JIA(A)) return "";
    let Z = r3(A);
    if (G && (Q || B)) {
        let Y = Q ?? 1,
            J = B ? `lines ${Y}-${Y+B-1}` : `from line ${Y}`;
        return `${Z} · ${J}`
    }
    return Z
}

