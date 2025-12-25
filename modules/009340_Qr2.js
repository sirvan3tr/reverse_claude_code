function Qr2({
    message: A,
    addMargin: Q,
    verbose: B
}) {
    if (A.subtype !== "stop_hook_summary" && !B && A.level === "info") return null;
    if (A.subtype === "api_error") return Y5.createElement(eo2, {
        message: A
    });
    if (A.subtype === "stop_hook_summary") return Y5.createElement(yA7, {
        message: A,
        addMargin: Q,
        verbose: B
    });
    let Z = A.content;
    return Y5.createElement(T, {
        flexDirection: "row",
        width: "100%"
    }, Y5.createElement(vA7, {
        content: Z,
        addMargin: Q,
        dot: A.level !== "info",
        color: A.level === "warning" ? "warning" : void 0,
        dimColor: A.level === "info"
    }))
}

