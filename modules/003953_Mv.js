function Mv() {
    let [A, Q] = lg.useState(tn1), [B, G] = lg.useState(!1), Z = lg.useCallback((J) => {
        Q(J), G(!1)
    }, []);
    lg.useEffect(() => {
        if (!process.stdout.isTTY) return;
        if (S0A.add(Z), S0A.size === 1) process.stdout.write("\x1B[?1004h"), process.stdin.on("data", en1);
        return () => {
            if (S0A.delete(Z), S0A.size === 0) process.stdin.off("data", en1), process.stdout.write("\x1B[?1004l")
        }
    }, [Z]), lg.useEffect(() => {
        if (!A && B) n("tengu_typing_without_terminal_focus", {})
    }, [A, B]);
    let Y = lg.useCallback((J, X) => {
        if (J === "\x1B[I" || J === "\x1B[O" || J === "[I" || J === "[O") return "";
        if ((J || X) && !A) G(!0);
        return J
    }, [A]);
    return {
        isFocused: A || B,
        filterFocusSequences: Y
    }
}
