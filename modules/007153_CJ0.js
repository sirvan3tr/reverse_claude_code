function CJ0(A, Q) {
    let B = A.agentId;
    UW(B, Q, (G) => {
        if (G.status !== "running") return G;
        if (G.unregisterCleanup?.(), A.content && A.content.length > 0) {
            let Z = A.content.filter((Y) => Y.type === "text").map((Y) => {
                if (Y.type === "text") return Y.text;
                return ""
            }).join(`
`);
            ku(B, `
--- RESULT ---
${Z}
`)
        }
        return {
            ...G,
            status: "completed",
            result: A,
            endTime: Date.now()
        }
    })
}

