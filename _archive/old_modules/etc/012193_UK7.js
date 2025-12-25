function UK7(A, Q, B) {
    if (A === "stdio") return Q.createCanUseTool();
    else if (A) {
        let G = B.find((Z) => Z.name === A);
        if (!G) {
            let Z = `Error: MCP tool ${A} (passed via --permission-prompt-tool) not found. Available MCP tools: ${B.map((Y)=>Y.name).join(", ")||"none"}`;
            throw process.stderr.write(`${Z}
`), c6(1), Error(Z)
        }
        if (!G.inputJSONSchema) {
            let Z = `Error: tool ${A} (passed via --permission-prompt-tool) must be an MCP tool`;
            throw process.stderr.write(`${Z}
`), c6(1), Error(Z)
        }
        return $K7(G)
    }
    return V$
}
