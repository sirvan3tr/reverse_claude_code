function Gs3() {
    let A = [],
        Q = jA(),
        B = kQ(),
        G = s30(vQ(), "ide");
    if (Q.existsSync(G)) A.push(G);
    if (B !== "wsl") return A;
    let Z = process.env.USERPROFILE;
    if (!Z) try {
        let Y = xZ("powershell.exe -Command '$env:USERPROFILE'");
        if (Y) Z = Y.trim()
    } catch {
        k("Unable to get Windows USERPROFILE via PowerShell - IDE detection may be incomplete")
    }
    if (Z) {
        let J = new IWA(process.env.WSL_DISTRO_NAME).toLocalPath(Z),
            X = y81(J, ".claude", "ide");
        if (Q.existsSync(X)) A.push(X)
    }
    try {
        if (Q.existsSync("/mnt/c/Users")) {
            let J = Q.readdirSync("/mnt/c/Users");
            for (let X of J) {
                if (X.name === "Public" || X.name === "Default" || X.name === "Default User" || X.name === "All Users") continue;
                let I = s30("/mnt/c/Users", X.name, ".claude", "ide");
                if (Q.existsSync(I)) A.push(I)
            }
        }
    } catch (Y) {
        t(Y instanceof Error ? Y : Error(String(Y)))
    }
    return A
}
