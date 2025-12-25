function Xl2(A) {
    let Q = A.metadata;
    return Q?.sessionId ? `/resume ${Q.sessionId}` : `/resume ${A.displayText}`
}

