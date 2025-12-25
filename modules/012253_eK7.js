function eK7(A) {
    let Q = 0,
        B = {
            exitOnCtrlC: A,
            onFlicker: (G, Z, Y, J) => {
                if (J === "resize") return;
                let X = Date.now();
                if (X - Q < 1000) n("tengu_flicker", {
                    desiredHeight: G,
                    actualHeight: Z,
                    ink2Enabled: Y,
                    reason: J
                });
                Q = X
            }
        };
    if (!process.stdin.isTTY && !F0(!1) && !process.argv.includes("mcp")) {
        if (n("tengu_stdin_interactive", {}), process.platform !== "win32") try {
            let G = fK7("/dev/tty", "r");
            B = {
                ...B,
                stdin: new bK7(G)
            }
        } catch (G) {
            t(G)
        }
    }
    return B
}
