async function VA2(A, Q, B = fetch) {
    return await p30(A, {
        "MCP-Protocol-Version": Q
    }, B)
}

