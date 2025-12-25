function Ol2() {
    if (mi.isEnabled() && DQ.terminal === "Apple_Terminal" && oDB()) return "option + ⏎ for newline";
    if (mi.isEnabled() && aDB()) return "shift + ⏎ for newline";
    return rDB() ? "\\⏎ for newline" : "backslash (\\) + return (⏎) for newline"
}
