function s65(A) {
    let Q = Date.now(),
        B = Math.random().toString(36).substring(2, 8),
        G;
    if (typeof A === "string") G = "local";
    else switch (A.source) {
        case "npm":
            G = "npm";
            break;
        case "pip":
            G = "pip";
            break;
        case "github":
            G = "github";
            break;
        case "url":
            G = "git";
            break;
        default:
            G = "unknown"
    }
    return `temp_${G}_${Q}_${B}`
}
