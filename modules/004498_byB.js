function byB(A = {}) {
    let Q = new FMA(A.parentContext);
    if (A.span) Q = Q.setValue($XA.span, A.span);
    if (A.namespace) Q = Q.setValue($XA.namespace, A.namespace);
    return Q
}
