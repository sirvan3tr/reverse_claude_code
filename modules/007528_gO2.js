function gO2(A, Q) {
    if (!HD()) return;
    let B = CL(A),
        G = vV.get(B);
    if (!G) return;
    let Y = {
        duration_ms: Date.now() - G.startTime
    };
    if (Q) {
        if (Q.numSuccess !== void 0) Y.num_success = Q.numSuccess;
        if (Q.numBlocking !== void 0) Y.num_blocking = Q.numBlocking;
        if (Q.numNonBlockingError !== void 0) Y.num_non_blocking_error = Q.numNonBlockingError;
        if (Q.numCancelled !== void 0) Y.num_cancelled = Q.numCancelled
    }
    G.span.setAttributes(Y), G.span.end(), vV.delete(B)
}
