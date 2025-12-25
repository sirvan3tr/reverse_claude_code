function L82(A) {
    return Object.values(A).every((Q) => Q.type === "sdk" && Q.name === "claude-vscode")
}

