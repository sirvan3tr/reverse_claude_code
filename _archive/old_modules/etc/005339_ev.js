function ev(A) {
    let Q = {
        operation: A.operation,
        tool: A.tool,
        filePathHash: XP3(A.filePath)
    };
    if (A.content !== void 0 && A.content.length <= WP3) Q.contentHash = IP3(A.content);
    if (A.type !== void 0) Q.type = A.type;
    n("tengu_file_operation", Q)
}
