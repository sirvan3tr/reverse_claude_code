function Jb4() {
    if (process.env.TERMINAL_EMULATOR === "JetBrains-JediTerm") {
        if (DQ.platform !== "darwin") return Yb4() || "pycharm"
    }
    return DQ.terminal
}
