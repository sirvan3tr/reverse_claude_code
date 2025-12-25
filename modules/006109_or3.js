function or3(A) {
    let Q = wTA.homedir(),
        B = [],
        G = UA2[A.toLowerCase()];
    if (!G) return B;
    let Z = process.env.APPDATA || aH.join(Q, "AppData", "Roaming"),
        Y = process.env.LOCALAPPDATA || aH.join(Q, "AppData", "Local");
    switch (wTA.platform()) {
        case "darwin":
            if (B.push(aH.join(Q, "Library", "Application Support", "JetBrains"), aH.join(Q, "Library", "Application Support")), A.toLowerCase() === "androidstudio") B.push(aH.join(Q, "Library", "Application Support", "Google"));
            break;
        case "win32":
            if (B.push(aH.join(Z, "JetBrains"), aH.join(Y, "JetBrains"), aH.join(Z)), A.toLowerCase() === "androidstudio") B.push(aH.join(Y, "Google"));
            break;
        case "linux":
            B.push(aH.join(Q, ".config", "JetBrains"), aH.join(Q, ".local", "share", "JetBrains"));
            for (let J of G) B.push(aH.join(Q, "." + J));
            if (A.toLowerCase() === "androidstudio") B.push(aH.join(Q, ".config", "Google"));
            break;
        default:
            break
    }
    return B
}

