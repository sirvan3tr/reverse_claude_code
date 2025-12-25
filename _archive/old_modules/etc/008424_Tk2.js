function Tk2(A, Q) {
    if (Q.mode === "bypassPermissions") return {
        behavior: "passthrough",
        message: "Bypass mode is handled in main permission flow"
    };
    if (Q.mode === "dontAsk") return {
        behavior: "passthrough",
        message: "DontAsk mode is handled in main permission flow"
    };
    let B = fV(A.command);
    for (let G of B) {
        let Z = um5(G, Q);
        if (Z.behavior !== "passthrough") return Z
    }
    return {
        behavior: "passthrough",
        message: "No mode-specific validation required"
    }
}
