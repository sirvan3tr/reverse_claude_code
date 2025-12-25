var dYA = O(() => {
    m6();
    ELA();
    Ri1();
    FQ();
    n5();
    u6();
    HQ();
    lDB();
    rI();
    c1();
    bA();
    G3();
    $B3 = {
        type: "local-jsx",
        name: "terminal-setup",
        userFacingName() {
            return "terminal-setup"
        },
        description: DQ.terminal === "Apple_Terminal" ? "Enable Option+Enter key binding for newlines and visual bell" : "Install Shift+Enter key binding for newlines",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q) {
            if (!CLA()) {
                let G = DQ.terminal || "your current terminal",
                    Z = kQ(),
                    Y = "";
                if (Z === "macos") Y = `   • macOS: iTerm2, Apple Terminal
`;
                else if (Z === "windows") Y = `   • Windows: Windows Terminal
`;
                let J = `Terminal setup cannot be run from ${G}.

This command configures a convenient Shift+Enter shortcut for multi-line prompts.
${V1.dim("Note: You can already use backslash (\\) + return to add newlines.")}

To set up the shortcut (optional):
1. Exit tmux/screen temporarily
2. Run /terminal-setup directly in one of these terminals:
${Y}   • IDE: VSCode, Cursor, Windsurf, Zed
   • Other: Ghostty, WezTerm, Kitty, Alacritty, Warp
3. Return to tmux/screen - settings will persist`;
                return A(J), null
            }
            let B = await Si1(Q.options.theme);
            return A(B), null
        }
    };
    mi = $B3
});
