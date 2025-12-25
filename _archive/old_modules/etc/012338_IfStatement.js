if (process.env.CLAUDE_CODE_REMOTE === "true") {
    let A = process.env.NODE_OPTIONS || "";
    process.env.NODE_OPTIONS = A ? `${A} --max-old-space-size=8192` : "--max-old-space-size=8192"
}
