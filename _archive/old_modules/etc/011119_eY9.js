function eY9({
    selectedEvent: A,
    selectedMatcher: Q,
    eventDescription: B,
    fullDescription: G,
    supportsMatcher: Z,
    command: Y,
    onChangeCommand: J,
    onCancel: X
}) {
    let [I, W] = V6.useState(Y.length), {
        columns: K
    } = KB(), V = Y.trim().split(/\s+/)[0] || "", H = V && !V.startsWith("/") && !V.startsWith("~") && V.includes("/"), D = /\bsudo\b/.test(Y);
    return V6.createElement(I6, {
        title: "Add new hook",
        onCancel: X,
        borderDimColor: !1
    }, V6.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, V6.createElement(T, {
        flexDirection: "column"
    }, V6.createElement(C, {
        dimColor: !0
    }, G1.info, " Hooks execute shell commands with your full user permissions. Only use hooks from trusted sources.", " ", V6.createElement(X9, {
        url: "https://code.claude.com/docs/en/hooks"
    }, "Learn more"))), V6.createElement(C, null, "Event: ", V6.createElement(C, {
        bold: !0
    }, A), " - ", B), G && V6.createElement(T, null, V6.createElement(C, {
        dimColor: !0
    }, G)), Z && V6.createElement(C, null, "Matcher: ", V6.createElement(C, {
        bold: !0
    }, Q)), V6.createElement(C, null, "Command:"), V6.createElement(T, {
        borderStyle: "round",
        borderDimColor: !0,
        paddingLeft: 1,
        paddingRight: 1
    }, V6.createElement(C6, {
        value: Y,
        onChange: J,
        columns: K - 8,
        showCursor: !0,
        cursorOffset: I,
        onChangeCursorOffset: W,
        multiline: !0
    })), (H || D) && V6.createElement(T, {
        flexDirection: "column",
        gap: 0
    }, H && V6.createElement(C, {
        color: "warning"
    }, G1.warning, " Using a relative path for the executable may be insecure. Consider using an absolute path instead."), D && V6.createElement(C, {
        color: "warning"
    }, G1.warning, " Using sudo in hooks can be dangerous and may expose your system to security risks.")), V6.createElement(C, {
        dimColor: !0
    }, "Examples:", V6.createElement(IW, null), `• jq -r '.tool_input.file_path | select(endswith(".go"))' | xargs -r gofmt -w`, V6.createElement(IW, null), `• jq -r '"\\(.tool_input.command) - \\(.tool_input.description // "No description")"' >> ~/.claude/bash-command-log.txt`, V6.createElement(IW, null), "• /usr/local/bin/security_check.sh", V6.createElement(IW, null), "• python3 ~/hooks/validate_changes.py")))
}
