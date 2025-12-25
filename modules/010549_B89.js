function B89(A) {
    let Q = [],
        B = 0,
        G = 0;
    for (let Y of A)
        if (Y.type === "image") G++;
        else if (Y.type === "text" && "text" in Y) {
        B++;
        let J = Y.text.slice(0, 200);
        Q.push(J + (Y.text.length > 200 ? "..." : ""))
    }
    let Z = [];
    if (G > 0) Z.push(`[${G} image${G>1?"s":""}]`);
    if (B > 0) Z.push(`[${B} text block${B>1?"s":""}]`);
    return `MCP Result: ${Z.join(", ")}${Q.length>0?`

`+Q.join(`

`):""}`
}
