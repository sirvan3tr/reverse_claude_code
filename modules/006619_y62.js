async function y62(A, Q) {
    let B = await AKA({
        manifest: A,
        extensionPath: Q,
        systemDirs: Io(),
        userConfig: {},
        pathSeparator: "/"
    });
    if (!B) {
        let G = Error(`Failed to generate MCP server configuration from manifest "${A.name}"`);
        throw t(G), G
    }
    return B
}
