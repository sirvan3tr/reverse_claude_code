function FB(A, Q) {
    if (!process.env.SRT_DEBUG) return;
    let B = Q?.level || "info",
        G = "[SandboxDebug]";
    switch (B) {
        case "error":
            console.error(`${G} ${A}`);
            break;
        case "warn":
            console.warn(`${G} ${A}`);
            break;
        default:
            console.error(`${G} ${A}`)
    }
}
