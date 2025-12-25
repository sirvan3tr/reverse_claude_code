function OJ9(A, Q, B, G, Z, Y) {
    let J = Q.replace(/\n/g, "\\n"),
        I = B === void 0 || B.length === 1 && B[0] === "*" ? "" : `
tools: ${B.join(", ")}`,
        W = Y ? `
model: ${Y}` : "",
        K = Z ? `
color: ${Z}` : "";
    return `---
name: ${A}
description: ${J}${I}${W}${K}
---

${G}
`
}

