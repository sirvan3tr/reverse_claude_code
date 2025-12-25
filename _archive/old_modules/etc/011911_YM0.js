function YM0(A) {
    let Q = jF(A);
    if (!Q || !Q.toolName) return null;
    return `${Q.serverName}/${Q.toolName}`
}
