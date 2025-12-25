function Zw0({
    mode: A,
    isLoading: Q,
    hideAgentPrefix: B
}) {
    let G = m17(),
        Z = void 0;
    return jS.createElement(T, {
        alignItems: "flex-start",
        alignSelf: "flex-start",
        flexWrap: "nowrap",
        justifyContent: "flex-start"
    }, A === "bash" ? jS.createElement(C, {
        color: "bashBorder",
        dimColor: Q
    }, "! ") : A === "background" ? jS.createElement(C, {
        color: "background",
        dimColor: Q
    }, "& ") : jS.createElement(d17, {
        isLoading: Q,
        agentName: void 0,
        ...{}
    }))
}
