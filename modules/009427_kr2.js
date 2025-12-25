function kr2({
    message: A,
    isTranscriptMode: Q
}) {
    if (!(Q && A.timestamp && A.type === "assistant" && A.message.content.some((Z) => Z.type === "text"))) return null;
    let G = new Date(A.timestamp).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: !0
    });
    return dU0.default.createElement(T, {
        marginTop: 1,
        minWidth: G.length
    }, dU0.default.createElement(C, {
        dimColor: !0
    }, G))
}
