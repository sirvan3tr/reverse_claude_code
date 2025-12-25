async function R9A(A) {
    let B = b1().preferredNotifChannel,
        G = "none";
    switch (await VH0(A), B) {
        case "auto":
            if (DQ.terminal === "Apple_Terminal")
                if (await sS5()) KH0(), G = "terminal_bell";
                else G = "no_method_available";
            else if (DQ.terminal === "iTerm.app") WH0(A), G = "iterm2";
            else if (DQ.terminal === "kitty") Qj2(A), G = "kitty";
            else if (DQ.terminal === "ghostty") rS5(A), G = "ghostty";
            else G = "no_method_available";
            break;
        case "iterm2":
            WH0(A), G = "iterm2";
            break;
        case "terminal_bell":
            KH0(), G = "terminal_bell";
            break;
        case "iterm2_with_bell":
            WH0(A), KH0(), G = "iterm2_with_bell";
            break;
        case "kitty":
            Qj2(A), G = "kitty";
            break;
        case "notifications_disabled":
            G = "disabled";
            break
    }
    n("tengu_notification_method_used", {
        configured_channel: B,
        method_used: G,
        term: DQ.terminal
    })
}
