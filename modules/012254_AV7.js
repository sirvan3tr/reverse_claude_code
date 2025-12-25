async function AV7(A, Q) {
    if (!process.stdin.isTTY && !process.argv.includes("mcp")) {
        if (Q === "stream-json") return process.stdin;
        process.stdin.setEncoding("utf8");
        let B = "";
        return process.stdin.on("data", (G) => {
            B += G
        }), await new Promise((G) => {
            process.stdin.on("end", G)
        }), [A, B].filter(Boolean).join(`
`)
    }
    return A
}
