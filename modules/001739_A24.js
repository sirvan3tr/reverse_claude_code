function A24(A) {
    if (A === "git") {
        let Q = ["C:\\Program Files\\Git\\cmd\\git.exe", "C:\\Program Files (x86)\\Git\\cmd\\git.exe"];
        for (let B of Q)
            if (Dq1(B)) return B
    }
    try {
        let B = umA(`where.exe ${A}`, {
                stdio: "pipe",
                encoding: "utf8"
            }).trim().split(`\r
`).filter(Boolean),
            G = t1().toLowerCase();
        for (let Z of B) {
            let Y = Z5A.resolve(Z).toLowerCase();
            if (Z5A.dirname(Y).toLowerCase() === G || Y.startsWith(G + Z5A.sep)) {
                k(`Skipping potentially malicious executable in current directory: ${Z}`);
                continue
            }
            return Z
        }
        return null
    } catch {
        return null
    }
}
