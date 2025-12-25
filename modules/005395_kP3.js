function kP3(A, Q) {
    if (!Q) return A;
    return Q.reduce((B, G) => B?.[G], A)
}

