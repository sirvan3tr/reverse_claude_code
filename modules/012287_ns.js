function ns() {
    let A = OD1();
    if (!xI7(A)) {
        let Q = PFA();
        throw Error(`MCP state file not found at ${A} (session: ${Q}). Is Claude Code running?`)
    }
    try {
        return JSON.parse(SI7(A, "utf-8"))
    } catch (Q) {
        throw Error(`Error reading MCP state file ${A}: ${Q instanceof Error?Q.message:String(Q)}`)
    }
}

