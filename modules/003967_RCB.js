function RCB(A, Q) {
    let B = A.flatMap(t63);
    return {
        tool_use_id: Q,
        type: "tool_result",
        content: B.reduce((G, Z) => {
            if (G.length === 0) return [Z];
            let Y = G[G.length - 1];
            if (Y && Y.type === "text" && Z.type === "text") return Y.text += `
` + Z.text, G;
            return [...G, Z]
        }, [])
    }
}

