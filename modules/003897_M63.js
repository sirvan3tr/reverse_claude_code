function M63(A) {
    let Q = A.trim();
    if (!Q) return null;
    let B = Q.match(/^git@([^:]+):(.+?)(?:\.git)?$/);
    if (B && B[1] && B[2]) return `${B[1]}/${B[2]}`.toLowerCase();
    let G = Q.match(/^(?:https?|ssh):\/\/(?:[^@]+@)?([^/]+)\/(.+?)(?:\.git)?$/);
    if (G && G[1] && G[2]) return `${G[1]}/${G[2]}`.toLowerCase();
    return null
}
