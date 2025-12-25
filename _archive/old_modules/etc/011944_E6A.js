function E6A(A, Q) {
    if (!Q) return Error(`Server '${A}' not found`);
    if (Q !== "connected") return Error(`Server '${A}' is not connected (${Q==="needs-auth"?"needs authentication":Q}). Run '/mcp' to manage server connections.`);
    return null
}
