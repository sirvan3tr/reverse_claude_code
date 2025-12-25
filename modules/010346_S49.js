function S49(A, Q, {
    verbose: B
}) {
    if (A.resultCount !== void 0 && A.fileCount !== void 0) return bW.default.createElement(J27, {
        operation: A.operation,
        resultCount: A.resultCount,
        fileCount: A.fileCount,
        content: A.result,
        verbose: B
    });
    return bW.default.createElement(k0, null, bW.default.createElement(C, null, A.result))
}
