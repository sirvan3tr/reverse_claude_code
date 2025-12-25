function rc2(A) {
    switch (A.type) {
        case "file":
            return {
                id: `file-${A.path}`, displayText: A.displayText, description: A.description
            };
        case "mcp_resource":
            return {
                id: `mcp-resource-${A.server}__${A.uri}`, displayText: A.displayText, description: A.description
            };
        case "agent":
            return {
                id: `agent-${A.agentType}`, displayText: A.displayText, description: A.description, color: A.color
            };
        case "mcp_server":
            return {
                id: `mcp-server-${A.serverName}`, displayText: A.displayText, description: A.description, metadata: {
                    serverName: A.serverName,
                    enabled: A.enabled
                }
            }
    }
}

