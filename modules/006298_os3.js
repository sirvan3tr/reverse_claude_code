async function os3(A, Q) {
    let B = A.content;
    if (!B) return A;
    if ((typeof B === "string" ? B.length : JSON.stringify(B).length) <= iA2) return A;
    if (!gZ("tengu_tool_result_persistence")) return A;
    let Z = await mBA(B, A.tool_use_id);
    if (dBA(Z)) return A;
    let Y = as3(Z);
    return n("tengu_tool_result_persisted", {
        toolName: Q,
        originalSizeBytes: Z.originalSize,
        persistedSizeBytes: Y.length,
        estimatedOriginalTokens: Math.ceil(Z.originalSize / X50),
        estimatedPersistedTokens: Math.ceil(Y.length / X50)
    }), {
        ...A,
        content: Y
    }
}

