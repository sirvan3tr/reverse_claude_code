function fr2({
    message: A,
    isTranscriptMode: Q
}) {
    if (!(Q && A.type === "assistant" && A.message.model && A.message.content.some((G) => G.type === "text"))) return null;
    return pU0.default.createElement(T, {
        marginTop: 1,
        marginLeft: 1,
        minWidth: A.message.model.length + 8
    }, pU0.default.createElement(C, {
        dimColor: !0
    }, A.message.model))
}
