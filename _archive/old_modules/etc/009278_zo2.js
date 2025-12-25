function zo2({
    addMargin: A,
    param: {
        text: Q
    }
}) {
    let B = Q9(Q, "command-message"),
        G = Q9(Q, "command-args");
    if (!B) return null;
    k(`UserCommandMessage rendering: "${B}" (args: "${G||"none"}")`);
    let Z = B.startsWith("The ");
    if (k(`  isSkillFormat: ${Z}`), Z) {
        let J = [B, G].filter(Boolean).join(" ");
        return yd.createElement(T, {
            flexDirection: "column",
            marginTop: A ? 1 : 0,
            width: "100%"
        }, yd.createElement(C, {
            backgroundColor: "userMessageBackground",
            color: "text"
        }, "> ", J, " "))
    }
    let Y = `/${[B,G].filter(Boolean).join(" ")}`;
    return yd.createElement(T, {
        flexDirection: "column",
        marginTop: A ? 1 : 0,
        width: "100%"
    }, yd.createElement(C, {
        backgroundColor: "userMessageBackground",
        color: "text"
    }, "> ", Y, " "))
}
