function os5({
    messages: A,
    toolUseID: Q,
    hookEvent: B
}) {
    let G = A.filter((Z) => Z.type === "progress" && Z.data.type === "hook_progress" && Z.data.hookEvent === B && Z.parentToolUseID === Q);
    return PW.createElement(T, {
        flexDirection: "column",
        marginLeft: 2
    }, G.map((Z) => PW.createElement(C, {
        dimColor: !0,
        key: Z.uuid
    }, "· ", Z.data.hookName, ": ", Z.data.command)))
}
