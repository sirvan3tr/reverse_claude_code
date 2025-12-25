function bF0(A) {
    if (!J_({
            name: A
        })) return null;
    let Q = jF(A);
    if (!Q) return null;
    return YKA(Q.serverName)?.scope ?? null
}
