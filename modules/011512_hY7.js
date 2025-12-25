function hY7(A) {
    let B = A.filter((Z) => Z.type === "connected").filter((Z) => Z.instructions);
    if (B.length === 0) return "";
    return `
# MCP Server Instructions

The following MCP servers have provided instructions for how to use their tools and resources:

${B.map((Z)=>{return`## ${Z.name}
${Z.instructions}`}).join(`

    `)}
`
}

