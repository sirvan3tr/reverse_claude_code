function qZA(A, Q, B, G) {
    if (process.env.CLAUDE_CODE_SUBAGENT_MODEL) return process.env.CLAUDE_CODE_SUBAGENT_MODEL;
    if (B) return $K(B);
    let Z = A ?? yD8();
    if (!Z) return $K(Tg1);
    if (Z === "inherit") return D1A({
        permissionMode: G ?? "default",
        mainLoopModel: Q,
        exceeds200kTokens: !1
    });
    return $K(Z)
}

