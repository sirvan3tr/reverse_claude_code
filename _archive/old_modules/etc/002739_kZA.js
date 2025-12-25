function kZA() {
    let A = process.env.SHELL || "";
    if (A.includes("zsh")) return "zsh";
    if (A.includes("bash")) return "bash";
    if (A.includes("fish")) return "fish";
    return "unknown"
}
