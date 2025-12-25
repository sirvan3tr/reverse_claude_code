function Gs5() {
    let A = process.env.CLAUDE_CODE_SHELL;
    if (A)
        if ((A.includes("bash") || A.includes("zsh")) && _$0(A)) return k(`Using shell override: ${A}`), A;
        else k(`CLAUDE_CODE_SHELL="${A}" is not a valid bash/zsh path, falling back to detection`);
    let Q = (V) => {
            try {
                return rr5(`which ${V}`, {
                    stdio: ["ignore", "pipe", "ignore"]
                }).toString().trim()
            } catch {
                return null
            }
        },
        B = process.env.SHELL,
        G = B && (B.includes("bash") || B.includes("zsh")),
        Z = B?.includes("bash"),
        Y = Q("zsh"),
        J = Q("bash"),
        X = ["/bin", "/usr/bin", "/usr/local/bin", "/opt/homebrew/bin"],
        W = (Z ? ["bash", "zsh"] : ["zsh", "bash"]).flatMap((V) => X.map((H) => `${H}/${V}`));
    if (Z) {
        if (J) W.unshift(J);
        if (Y) W.push(Y)
    } else {
        if (Y) W.unshift(Y);
        if (J) W.push(J)
    }
    if (G && _$0(B)) W.unshift(B);
    let K = W.find((V) => V && _$0(V));
    if (!K) {
        let V = "No suitable shell found. Claude CLI requires a Posix shell environment. Please ensure you have a valid shell installed and the SHELL environment variable set.";
        throw t(Error(V)), Error(V)
    }
    return K
}
