function pW1({
    children: A,
    dynamicMcpConfig: Q,
    isStrictMcpConfig: B,
    mcpCliEndpoint: G
}) {
    let {
        reconnectMcpServer: Z,
        toggleMcpServer: Y
    } = Gl2(Q, B, G), J = Td.useMemo(() => ({
        reconnectMcpServer: Z,
        toggleMcpServer: Y
    }), [Z, Y]);
    return Td.default.createElement(S$0.Provider, {
        value: J
    }, A)
}
