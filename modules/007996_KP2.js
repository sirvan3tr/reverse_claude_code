function KP2(A, Q, B) {
    if (!ED0(A)) return null;
    if (!DD0(Q).isValid) return null;
    let Z = B(),
        Y = DD0(Z);
    if (!Y.isValid) return {
        result: !1,
        message: `Claude Code settings.json validation failed after edit:
${Y.error}

Full schema:
${Y.fullSchema}
IMPORTANT: Do not update the env unless explicitly instructed to do so.`,
        errorCode: 10
    };
    return null
}
