function Us5(A) {
    switch (A) {
        case "http":
            return "HTTP";
        case "ws":
        case "ws-ide":
            return "WebSocket";
        default:
            return "SSE"
    }
}
