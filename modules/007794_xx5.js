async function xx5(A, Q) {
    let B = f81(Q.options.mcpClients);
    if (!B || A?.lineStart === void 0 || !A.text || !A.filePath) return [];
    let G = await Q.getAppState();
    if (DHA(A.filePath, G.toolPermissionContext)) return [];
    return [{
        type: "selected_lines_in_ide",
        ideName: B,
        lineStart: A.lineStart,
        lineEnd: A.lineStart + A.lineCount - 1,
        filename: A.filePath,
        content: A.text
    }]
}

