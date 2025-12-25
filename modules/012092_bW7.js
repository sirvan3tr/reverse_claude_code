function bW7(A) {
    return GX(A).map((Q) => {
        if (Q.type === "user") {
            if (typeof Q.message.content === "string") return `User: ${Q.message.content}`;
            else if (Array.isArray(Q.message.content)) return `User: ${Q.message.content.filter((B)=>B.type==="text").map((B)=>B.type==="text"?B.text:"").join(`
`).trim()}`
        } else if (Q.type === "assistant") {
            let B = _9A(Q);
            if (B) return `Claude: ${_vA(B).trim()}`
        }
        return null
    }).filter((Q) => Q !== null).join(`

`)
}
