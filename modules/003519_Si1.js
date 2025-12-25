async function Si1(A) {
    let Q = "";
    switch (DQ.terminal) {
        case "iTerm.app":
            Q = await qB3(A);
            break;
        case "Apple_Terminal":
            Q = await NB3(A);
            break;
        case "vscode":
            Q = Ti1("VSCode", A);
            break;
        case "cursor":
            Q = Ti1("Cursor", A);
            break;
        case "windsurf":
            Q = Ti1("Windsurf", A);
            break;
        case "ghostty":
            Q = await wB3(A);
            break;
        case "WezTerm":
            Q = await UB3(A);
            break;
        case "kitty":
            Q = await LB3(A);
            break;
        case "alacritty":
            Q = await OB3(A);
            break;
        case "WarpTerminal":
            Q = MB3(A);
            break;
        case "zed":
            Q = RB3(A);
            break;
        case null:
            break
    }
    return d0((B) => {
        if (["iTerm.app", "vscode", "cursor", "windsurf", "ghostty", "WezTerm", "kitty", "alacritty", "WarpTerminal", "zed"].includes(DQ.terminal ?? "")) {
            if (B.shiftEnterKeyBindingInstalled === !0) return B;
            return {
                ...B,
                shiftEnterKeyBindingInstalled: !0
            }
        } else if (DQ.terminal === "Apple_Terminal") {
            if (B.optionAsMetaKeyInstalled === !0) return B;
            return {
                ...B,
                optionAsMetaKeyInstalled: !0
            }
        }
        return B
    }), hYA(), Q
}

