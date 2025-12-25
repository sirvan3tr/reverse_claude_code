function BK9(A) {
    return A.map((Q) => {
        if (Q.type === "command") return {
            type: "command",
            command: Q.command
        };
        else if (Q.type === "prompt") return {
            type: "prompt",
            prompt: Q.prompt
        };
        else if (Q.type === "function") return {
            type: "function",
            name: "function"
        };
        else if (Q.type === "callback") return {
            type: "callback",
            name: "callback"
        };
        return {
            type: "unknown"
        }
    })
}
