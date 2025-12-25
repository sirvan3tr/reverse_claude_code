function b02(A, Q) {
    let B = tq(),
        G = B.read();
    if (!G?.mcpOAuth) return;
    let Z = pBA(A, Q);
    if (G.mcpOAuth[Z]) delete G.mcpOAuth[Z], B.update(G), QQ(A, "Cleared stored tokens")
}
