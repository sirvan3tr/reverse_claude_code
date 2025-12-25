function il1() {
    let {
        env: A
    } = vKB, {
        TERM: Q,
        TERM_PROGRAM: B
    } = A;
    if (vKB.platform !== "win32") return Q !== "linux";
    return Boolean(A.WT_SESSION) || Boolean(A.TERMINUS_SUBLIME) || A.ConEmuTask === "{cmd::Cmder}" || B === "Terminus-Sublime" || B === "vscode" || Q === "xterm-256color" || Q === "alacritty" || Q === "rxvt-unicode" || Q === "rxvt-unicode-256color" || A.TERMINAL_EMULATOR === "JetBrains-JediTerm"
}
