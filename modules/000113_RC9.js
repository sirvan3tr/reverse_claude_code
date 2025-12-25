function RC9(A) {
    let Q = [],
        B = A.match(/^MCP server ["']([^"']+)["']/);
    if (B && B[1]) Q.push("mcp"), Q.push(B[1].toLowerCase());
    else {
        let Y = A.match(/^([^:[]+):/);
        if (Y && Y[1]) Q.push(Y[1].trim().toLowerCase())
    }
    let G = A.match(/^\[([^\]]+)]/);
    if (G && G[1]) Q.push(G[1].trim().toLowerCase());
    if (A.toLowerCase().includes("statsig event:")) Q.push("statsig");
    let Z = A.match(/:\s*([^:]+?)(?:\s+(?:type|mode|status|event))?:/);
    if (Z && Z[1]) {
        let Y = Z[1].trim().toLowerCase();
        if (Y.length < 30 && !Y.includes(" ")) Q.push(Y)
    }
    return Array.from(new Set(Q))
}

